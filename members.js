/* ===== MEMBERS (edit only this file) =====
   Each person: { name, role, img, linkedin, instagram, email, phone, x, github, facebook, youtube, whatsapp, website }
   - Photo: just save it as Images/members/firstname-lastname.jpg (lowercase, hyphens, no 'Rtr.'). No img: needed.
     Only use img: 'members/other-name.jpg' if a file has a different name.
   - Leave out (or leave '') anything you don't have yet.
   - avenue: a1 = Club, a2 = Community, a3 = Professional, a4 = International (sets the colour bar)
*/
window.MEMBERS = {
  showEmptyLinks: false, // false = show only links a person has; true = faint placeholders for missing ones

  board: [
    { name: 'Rtr. Madhesh Ravi',   role: 'President' },
    { name: 'Rtr. Yogeshwaran',    role: 'Vice President' },
    { name: 'Rtr. Aaruhya Kumar',  role: 'Secretary' },
    { name: 'Rtr. Sadhana',        role: 'Joint Secretary' },
    { name: 'Rtr. Mahalakshmi A',  role: 'Treasurer' },
    { name: 'Rtr. Rahav',          role: 'PRO' },
     { name: 'Rtr.  Nitheeshwar R',role: 'Associate PRO' },
    { name: 'Rtr. Vishnu Karnan',  role: 'Chief Sergeant-at-Arms' },
    { name: 'Rtr. Santhosh',       role: 'Deputy Sergeant-at-Arms' }
  ],

  teams: [
    { name: 'Club service', avenue: 'a1', members: [
      { name: 'Rtr. Vidhya', role: 'Director' },
      { name: 'Rtr. Harish', role: 'Associate' }
    ]},
    { name: 'Community service', avenue: 'a2', members: [
      { name: 'Rtr. Prajeevan',     role: 'Director' },
      { name: 'Rtr. Sherin Gritto', role: 'Associate' }
    ]},
    { name: 'International service', avenue: 'a4', members: [
      { name: 'Rtr. Nethan Reddy', role: 'Director' },
      { name: 'Rtr. Manju Shri',   role: 'Associate' }
    ]},
    { name: 'Professional service', avenue: 'a3', members: [
      { name: 'Rtr. Kulothungan', role: 'Director' },
      { name: 'Rtr. Balaji',      role: 'Associate' }
    ]},
    { name: 'Blood bank', avenue: '', members: [
      { name: 'Rtr. Mukesh',       role: 'Director' },
      { name: 'Rtr. Kanha Muduli', role: 'Associate' }
    ]},
    { name: 'Creative team', avenue: '', members: [
      { name: 'Rtr. Maghalakshmi P', role: 'Director' },
      { name: 'Rtr. Sri Durga',      role: 'Associate' }
    ]},
    { name: 'Editorial team', avenue: '', members: [
      { name: 'Rtr. Tamizharasu K', role: 'Director' },
      { name: 'Rtr. Tinu Aakash',   role: 'Associate' },
      { name: 'Rtr. Narendhiran',   role: 'Associate' },
      { name: 'Rtr. Sudharsan S',   role: 'Associate' }
    ]}
  ]
};
