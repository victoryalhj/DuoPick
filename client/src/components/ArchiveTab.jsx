import './ArchiveTab.css';
import { format } from 'date-fns';

export default function ArchiveTab ({ archivePlans = [], code, handleRemoveArchivedPlan }) {
  //Only include plans on or before the current time(past, present)
  //Filter plans into planList, return true for edge case(missing date, invalid date)
  const now = new Date();
  const planList = archivePlans.filter((plan) => {
    if (!plan.date) return true;

    const planDate = new Date(plan.date);
    if (Number.isNaN(planDate.getTime())) return true;
    return planDate <= now;
  })

  const sortPlan = [...planList].sort((a,b) => {
    const timeA = a.date? new Date(a.date).getTime() : 0;
    const timeB = b.date? new Date(b.date).getTime() : 0;
    return timeB - timeA;
  })


  return (
    <div>
      {sortPlan?.length > 0 ? (
        <div className='archived-list'>  
          {sortPlan.map((plan, index) => (
            <div key={`${plan.id}-${index}`} className='archived-card'>
              <div className='archived-card-title-area'>
                <h4>{plan.title}</h4>
                <div className='star'>{[1,2,3,4,5].map((star) => (
                    star <= plan.rating ? '★' : ''
                ))}</div>
              </div>
            
              <div className='archived-card-review'>{plan.review}</div>
            
              <div className='archived-card-category-area'>
                <div className='category'>{plan.category}</div>
                <div className='tags'>{plan.tags.map((tag, tagIndex) => <div key={`${plan.id}-${tagIndex}`} className='tag'>{tag}</div>)}</div>
                <div className='date'>{plan.date? format(new Date(plan.date), 'EEE, d MMM yyyy') : ''}</div>
              </div> 

              <div className='archived-card-budget-area'>
                <div>Planned £{plan.budget}</div>
                <div>Spent £{plan.actualSpent}</div>
              </div>

              <button 
                type='button'
                className='archived-card-remove-btn'
                onClick={() => handleRemoveArchivedPlan(plan.id)}
              >Remove</button>
            </div>
      ))}
       </div>
      ) : (
        <p>No archived plans yet.</p>
      )}
    </div>
  );
}
