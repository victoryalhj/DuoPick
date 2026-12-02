//Backend server base URL for sending API request from the frontend
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/groups';

// GroupSetup
export async function createGroup(groupData) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(groupData),
  })

  if (!response.ok) {
    throw new Error('Failed to create group')
  }

  return response.json()
}

// Get group information
export async function getGroupData(code) {
  const response = await fetch(`${API_URL}/${code}`);

  if (!response.ok) {
    throw new Error('Failed to fetch group data');
  }

  return response.json();
}

//Plan
//Request data from the server via fetch(), parse JSON to JS
export async function getPlanList(code) {
  const response = await fetch(`${API_URL}/${code}/plan`);
  if (!response.ok) {
    throw new Error('Failed to fetch plan');
  }
  return response.json();
}

export async function postPlanData(code, planData) {
  const response = await fetch(`${API_URL}/${code}/plan`, {
    method: 'POST',
    body: JSON.stringify(planData),
    headers: {
      'Content-Type': 'application/json',
    }
  });
  if (!response.ok) {
    throw new Error('Failed to post plan data');
  }
  return response.json();
}

export async function deletePlanData(code, planId) {
  const response = await fetch(`${API_URL}/${code}/plan/${planId}`, {
    method: 'DELETE'
  });
  if (!response.ok) {
    throw new Error('Failed to delete plan data');
  }
  return response.json();
}



// Archive
export async function getArchiveData(code) {
  const response = await fetch(`${API_URL}/${code}/archive`);
  if (!response.ok) {
    throw new Error('Failed to get archive data');
  }
  return response.json();
}


export async function postArchiveData(code, archiveData) {
  const response = await fetch(`${API_URL}/${code}/archive`, {
    method: 'POST',
    body: JSON.stringify(archiveData),
    headers: {
      'Content-Type': 'application/json',
    }
  });
  if (!response.ok) {
    throw new Error('Failed to post archive data')
  }
  return response.json();
}

export async function deleteArchiveData(code, planId) {
  const response = await fetch(`${API_URL}/${code}/archive/${planId}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    throw new Error('Failed to delete archive data')
  }
  return response.json();
}

// vote
export async function postVote(code, planId, member, vote) {
  const response = await fetch(`${API_URL}/${code}/plan/${planId}/vote`, {
    method: 'POST',
    body: JSON.stringify({ member, vote }),
    headers: {
      'Content-Type': 'application/json',
    }
  })
  if (!response.ok) {
    throw new Error('Failed to post vote');
  }
  return response.json();
}

// Wallet

// Get wallet data
export async function getWalletData(code) {
  const response = await fetch(`${API_URL}/${code}/wallet`);

  if (!response.ok) {
    throw new Error('Failed to fetch wallet data');
  }

  return response.json();
}

// Update monthly budget
export async function updateWalletBudget(code, budget) {
  const response = await fetch(`${API_URL}/${code}/wallet/budget`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ budget }),
  });

  if (!response.ok) {
    throw new Error('Failed to update budget');
  }

  return response.json();
}
// Add expense
export async function postExpense(code, expenseData) {
  const response = await fetch(`${API_URL}/${code}/wallet/expenses`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(expenseData),
  });

  if (!response.ok) {
    throw new Error('Failed to add expense');
  }

  return response.json();
}

// Delete expense
export async function deleteExpenseData(code, expenseId) {
  const response = await fetch(`${API_URL}/${code}/wallet/${expenseId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete expense');
  }

  return response.json();
}

// Add shopping item
export async function postShoppingItem(code, name) {
  const response = await fetch(`${API_URL}/${code}/wallet/shopping`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name }),
  });

  if (!response.ok) {
    throw new Error('Failed to add shopping item');
  }

  return response.json();
}

// Update shopping item
export async function updateShoppingItem(code, itemId, purchased) {
  const response = await fetch(`${API_URL}/${code}/wallet/shopping/${itemId}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ purchased }),
  });

  if (!response.ok) {
    throw new Error('Failed to update shopping item');
  }

  return response.json();
}

// Delete shopping item
export async function deleteShoppingItem(code, itemId) {
  const response = await fetch(`${API_URL}/${code}/wallet/shopping/${itemId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete shopping item');
  }

  return response.json();
}