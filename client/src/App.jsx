import GroupSetup from './components/GroupSetup'
import { useState, useEffect } from 'react';
import PlanTab from './components/PlanTab';
import WalletTab from './components/WalletTab';
import ArchiveTab from './components/ArchiveTab';
import { postArchiveData, getGroupData } from '../services/api';
import './App.css';

function App() {
  const [groupCode, setGroupCode] = useState(
    localStorage.getItem('groupCode') || ''
  );
  const [groupName, setGroupName] = useState('')
  const [activeTab, setActiveTab] = useState('Plan')
  const [groupMembers, setGroupMembers] = useState([])
  const [currentUser, setCurrentUser] = useState('')

  const [plans, setPlans] = useState([]);
  const [archivePlans, setArchivePlans] = useState([]);

  useEffect(() => {
    async function loadGroup() {
      try {
        const data = await getGroupData(groupCode);

        setGroupName(data.name);
        setGroupMembers(data.members || []);

        if (data.members?.length > 0) {
          setCurrentUser(data.members[0]);
        }
      } catch (error) {
        console.error('Failed to load group:', error);
      }
    }

    if (groupCode) {
      loadGroup();
    }
  }, [groupCode]);

  const unVotedPlans = plans.filter((plan) => groupMembers.some((member) => !(plan.votes?.[member])));

  function handleGroupReady(groupData) {
    if (!groupData) return;

    const code = groupData.code || groupData.groupCode || '';
    const name = groupData.name || groupData.groupName || '';
    const rawMember = groupData.groupMembers ?? groupData.members ?? [];

    setGroupCode(code);
    localStorage.setItem('groupCode', code);
    setGroupName(name);
    setPlans(groupData.plans || []);
    setArchivePlans(groupData.archivePlans || []);
    setActiveTab('Plan')

    if (name) {
      setGroupName(name);
    }
    if (Array.isArray(rawMember) && rawMember.length > 0) {
      setGroupMembers(rawMember);
      setCurrentUser(rawMember[0])
    }
  }

  if (!groupCode) {
    return <GroupSetup onGroupReady={handleGroupReady} />
  }

  //Find the plan card that matches planId
  async function handleArchivePlan(planId, archiveData) {
    const targetPlan = plans.find((plan) => plan.id === planId);

    if (!targetPlan) return;

    const completedPlan = {
      ...targetPlan,
      ...archiveData,
    }

    try {
      await postArchiveData(groupCode, completedPlan)
      //Keep existing archived plans and append the selected plan
      //Renew setPlans with which is not same planId
      setArchivePlans((prev) => [...prev, completedPlan]);
      setPlans((prev) => prev.filter((plan) => plan.id !== planId));
      setActiveTab('Archive');
    } catch (error) {
      console.log({ message: 'Failed to post archive data' }, error)

    }
  }

  function handleRemoveArchivedPlan(planId) {
    setArchivePlans((prevArchivedPlan) => prevArchivedPlan.filter((plan) => plan.id !== planId))
  }




  return (
    <main>
      <header>
        <div className='logo-area'>
          <h1>DuoPick</h1>
          <p>Decide together. Remember it. Spend Wisely.</p>
        </div>

        <div className='group-area'>
          <h3>{groupName}</h3>
          <button
            type='button'
            onClick={() => {
              localStorage.removeItem('groupCode');
              setGroupCode('');
              setPlans([]);
              setArchivePlans([]);
            }}

          >⇄ Switch group</button>
        </div>

        <div className='profile-area'>
          {groupMembers.map((member) => {
            const isCurrent = member === currentUser;
            return (
              <div
                key={member}
                onClick={() => setCurrentUser(member)}
                className={`user ${isCurrent ? 'active' : ''}`}
              >
                <span>{member[0]?.toUpperCase()}</span>
                <p>{isCurrent ? `${member}(you)` : member}</p>
              </div>


            )
          })}
        </div>

        {/* <div
          className='budget-area'
          onClick={() => setActiveTab('Wallet')}
        >
          <h3>Set budget</h3>
          <p>Open Wallet</p>
        </div> */}

        <div className='tabs-area'>
          <button
            type='button'
            onClick={() => { setActiveTab('Plan') }}
            className={`tab-btn ${activeTab === 'Plan' ? 'active' : ''}`}
          >Plan</button>
          <button
            type='button'
            onClick={() => { setActiveTab('Archive') }}
            className={`tab-btn ${activeTab === 'Archive' ? 'active' : ''}`}
          >Archive</button>
          <button
            type='button'
            onClick={() => { setActiveTab('Wallet') }}
            className={`tab-btn ${activeTab === 'Wallet' ? 'active' : ''}`}
          >Wallet</button>
        </div>
      </header>


      {unVotedPlans.length > 0 && (
        <div className='vote-notice-area'>
          <h3>
            {unVotedPlans.length} {unVotedPlans.length === 1 ? 'idea' : 'ideas'} need your vote!
          </h3>
          <button
            type='button'
            onClick={() => {
              setActiveTab('Plan')
              document.getElementById('vote-card-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }}
          >Vote now</button>
        </div>)}

      {/* <div className='decide-for-us-area'>
        <button>Decide for us</button>
      </div> */}

      {activeTab === 'Plan' && <PlanTab
        code={groupCode}
        groupMembers={groupMembers}
        currentUser={currentUser}
        plans={plans}
        setPlans={setPlans}
        handleArchivePlan={handleArchivePlan} />}

      {activeTab === 'Wallet' && <WalletTab code={groupCode} />}

      {activeTab === 'Archive' && <ArchiveTab
        archivePlans={archivePlans}
        code={groupCode}
        handleRemoveArchivedPlan={handleRemoveArchivedPlan}
      />}


    </main >
  )
}

export default App