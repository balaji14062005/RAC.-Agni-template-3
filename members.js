/* ===== MEMBERS (edit only this file) =====
   Each person: { name, role, img, linkedin, email, instagram, x }
   - img: a file inside the Images folder, e.g. 'team/madhesh.jpg' (portrait, about 4:5)
   - Leave out (or leave '') anything you don't have yet.
   - avenue: a1 = Club, a2 = Community, a3 = Professional, a4 = International (sets the colour bar)
*/
window.MEMBERS = {
  showEmptyLinks: true, // true = faint placeholder icons where a link is missing; false = hide them

  board: [
    { name: 'Rtr. Madhesh Ravi',   role: 'President' },
    { name: 'Rtr. Yogeshwaran',    role: 'Vice President' },
    { name: 'Rtr. Aaruhya Kumar',  role: 'Secretary' },
    { name: 'Rtr. Sadhana',        role: 'Joint Secretary' },
    { name: 'Rtr. Mahalakshmi A',  role: 'Treasurer' },
    { name: 'Rtr. Rahav',          role: 'PRO' },
    { name: 'Rtr. Vishnu Karnan',  role: 'Chief Sergeant-at-Arms' },
    { name: 'Rtr. Santhosh',       role: 'Deputy Sergeant-at-Arms' }
  ],

  teams: [
    { name: 'Club service', avenue: 'a1', members: [
      { name: 'Rtr. Vidhya', role: 'Director' },
      { name: 'Rtr. Harish', role: 'Member' }
    ]},
    { name: 'Community service', avenue: 'a2', members: [
      { name: 'Rtr. Prajeevan',    role: 'Director' },
      { name: 'Rtr. Sherin Gritto', role: 'Member' }
    ]},
    { name: 'International service', avenue: 'a4', members: [
      { name: 'Rtr. Nethan Reddy', role: 'Director' },
      { name: 'Rtr. Manju Shri',   role: 'Member' }
    ]},
    { name: 'Professional service', avenue: 'a3', members: [
      { name: 'Rtr. Kulothungan', role: 'Director' },
      { name: 'Rtr. Balaji',      role: 'Member' }
    ]},
    { name: 'Blood bank', avenue: '', members: [
      { name: 'Rtr. Mukesh',      role: 'Director' },
      { name: 'Rtr. Kanha Muduli', role: 'Member' }
    ]},
    { name: 'Creative team', avenue: '', members: [
      { name: 'Rtr. Maghalakshmi P', role: 'Director' },
      { name: 'Rtr. Sri Durga',      role: 'Member' }
    ]},
    { name: 'Editorial team', avenue: '', members: [
      { name: 'Rtr. Tamizharasu K', role: 'Director' },
      { name: 'Rtr. Tinu Aakash',   role: 'Member' },
      { name: 'Rtr. Narendhiran',   role: 'Member' },
      { name: 'Rtr. Sudharsan S',   role: 'Member' }
    ]}
  ]
};
