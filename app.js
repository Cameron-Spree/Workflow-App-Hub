// Application State
let state = {
  activeTab: 'landing',
  apps: JSON.parse(localStorage.getItem('wh_apps')) || [
    { id: 1, name: 'Blog Planner', description: 'Content strategy and execution management.', category: 'Planning', url: '#', status: 'Active' },
    { id: 2, name: 'Analytics Report Builder', description: 'Transform raw data into compelling executive summaries.', category: 'Analytics', url: '#', status: 'Active' },
    { id: 3, name: 'Campaign Tracker', description: 'Centralize marketing campaigns and monitor budgets.', category: 'Planning', url: '#', status: 'Active' }
  ],
  categories: JSON.parse(localStorage.getItem('wh_categories')) || ['Planning', 'Analytics', 'Operations']
};

// Initial Render
document.addEventListener('DOMContentLoaded', () => {
  render();
  setupNavigation();
});

function setupNavigation() {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const tab = e.target.dataset.tab;
      state.activeTab = tab;
      
      document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
      e.target.classList.add('active');
      
      render();
    });
  });
}

function render() {
  const root = document.getElementById('app-root');
  if (state.activeTab === 'landing') renderLanding(root);
  if (state.activeTab === 'library') renderLibrary(root);
  if (state.activeTab === 'pricing') renderPricing(root);
  if (state.activeTab === 'admin') renderAdmin(root);
}

function renderLanding(container) {
  container.innerHTML = `
    <section style="padding: 120px 0 80px; text-align: center; background: radial-gradient(ellipse at top right, #adc6ff44, transparent);">
      <div class="container">
        <div style="display: inline-flex; align-items: center; gap: 8px; background: white; border: 1px solid var(--color-outline-variant); padding: 4px 12px; border-radius: 20px; font-size: 12px; margin-bottom: 30px;">
          <span style="width: 8px; height: 8px; background: var(--color-secondary); border-radius: 50%;"></span>
          Workflow Hub v2.0 is Live
        </div>
        <h1 style="font-size: 56px; font-weight: 800; margin-bottom: 24px; letter-spacing: -1.5px; line-height: 1.1;">All Your Professional Tools in <br> One Unified Hub</h1>
        <p style="font-size: 18px; color: var(--color-on-surface-variant); max-width: 600px; margin: 0 auto 40px; line-height: 1.6;">Streamline your productivity. Whether you are a rigorous blog planner or a data-driven analyst, experience unmatched clarity.</p>
        <div style="display: flex; gap: 16px; justify-content: center; margin-bottom: 60px;">
          <button class="btn btn-primary" style="padding: 12px 30px;" onclick="state.activeTab='library'; render();">Get Started →</button>
          <button class="btn btn-outline" style="padding: 12px 30px;" onclick="state.activeTab='library'; render();">View App Library</button>
        </div>
        
        <div style="display: flex; flex-direction: column; align-items: center; gap: 10px;">
          <div style="display: flex; -webkit-space-x: -12px; space-x: -12px;">
            <img src="https://i.pravatar.cc/40?img=1" style="width: 40px; height: 40px; border-radius: 50%; border: 2px solid white;">
            <img src="https://i.pravatar.cc/40?img=2" style="width: 40px; height: 40px; border-radius: 50%; border: 2px solid white; margin-left: -10px;">
            <img src="https://i.pravatar.cc/40?img=3" style="width: 40px; height: 40px; border-radius: 50%; border: 2px solid white; margin-left: -10px;">
          </div>
          <p style="font-size: 12px; font-weight: 600;">Trusted by 10,000+ professionals</p>
        </div>
      </div>
    </section>

    <section style="padding: 80px 0; background: var(--color-surface-container);">
      <div class="container">
        <h2 style="text-align: center; margin-bottom: 50px;">Featured Core Apps</h2>
        <div style="display: grid; grid-template-columns: 1.5fr 1fr; gap: 24px;">
           <div class="card" style="display: flex; flex-direction: column; justify-content: center;">
              <span class="material-symbols-outlined" style="font-size: 40px; color: var(--color-secondary); margin-bottom: 20px;">edit_document</span>
              <h3>Blog Planner</h3>
              <p style="color: var(--color-on-surface-variant); margin: 15px 0;">Manage your entire editorial calendar in one view. From ideation to publication, track statuses effortlessly.</p>
              <div style="background: var(--color-surface-container-low); padding: 15px; border-radius: 8px; margin-top: 20px;">
                 <div style="display: flex; justify-content: space-between; font-size: 12px; font-weight: 700; margin-bottom: 10px;">
                    <span>Upcoming Posts</span>
                    <span style="color: var(--color-secondary);">View All</span>
                 </div>
                 <div style="font-size: 13px; padding: 8px; background: white; border: 1px solid #ddd; border-radius: 4px; margin-bottom: 5px;">Q3 Product Update Release Notes</div>
                 <div style="font-size: 13px; padding: 8px; background: white; border: 1px solid #ddd; border-radius: 4px;">Industry Trends Analysis 2024</div>
              </div>
           </div>
           <div class="card">
              <span class="material-symbols-outlined" style="font-size: 40px; color: var(--color-secondary); margin-bottom: 20px;">bar_chart</span>
              <h3>Analytics Report Builder</h3>
              <p style="color: var(--color-on-surface-variant); margin: 15px 0;">Transform raw data into compelling executive summaries. Drag and drop widgets to build reports.</p>
              <div style="height: 150px; background: url('https://lh3.googleusercontent.com/aida-public/AB6AXuCOYo8rwksZAoMCiqUTT6ElU9hyK8EJxo8DzhbPCO2MKTCJWz1YAox6j8dqSO7GH-WwkgIIbsMXaiJCDqvYs1rivvdEIxIWkt0YGh0G-bDcjMFQCBCWnsv90boP8VDmUJE1Qg55eJxY3qt_BnO9J5u5BMLicK1pbzpA8bbgzLM0m44dFXcW00alHDpv1uKRX9r26io_ZFglfJnqcR9Eh3eXkH690sOEDCHJK0O7g_QyP3kEKkhD9Yt7c_DY3vJYgbo10amP3IRrMbSL') center/cover; border-radius: 8px; opacity: 0.7;"></div>
           </div>
        </div>
      </div>
    </section>
  `;
}

function renderLibrary(container) {
  container.innerHTML = `
    <div class="container">
      <div style="display: flex; justify-content: space-between; align-items: center; margin: 40px 0;">
        <h1>App Library</h1>
        <input type="text" id="app-search" placeholder="Search apps..." style="padding: 10px; border-radius: 20px; border: 1px solid var(--color-outline-variant); width: 250px;">
      </div>
      <div id="library-content"></div>
    </div>
  `;
  
  const searchInput = document.getElementById('app-search');
  searchInput.addEventListener('input', () => updateLibraryContent(searchInput.value));
  updateLibraryContent('');
}

function updateLibraryContent(query) {
  const content = document.getElementById('library-content');
  const filtered = state.apps.filter(app => 
    app.name.toLowerCase().includes(query.toLowerCase()) || 
    app.description.toLowerCase().includes(query.toLowerCase()) ||
    app.category.toLowerCase().includes(query.toLowerCase())
  );

  const grouped = {};
  filtered.forEach(app => {
    if (!grouped[app.category]) grouped[app.category] = [];
    grouped[app.category].push(app);
  });

  let html = '';
  for (const cat in grouped) {
    html += `
      <h2 style="margin: 40px 0 20px; display: flex; align-items: center; gap: 10px;">
        <span class="material-symbols-outlined" style="color: var(--color-secondary);">category</span> ${cat}
      </h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 24px;">
        ${grouped[cat].map(app => `
          <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: start;">
               <h3 style="margin-bottom: 10px;">${app.name}</h3>
               <span style="font-size: 10px; background: #e0f0ff; color: #0058be; padding: 2px 8px; border-radius: 10px;">${app.status}</span>
            </div>
            <p style="font-size: 14px; color: var(--color-on-surface-variant); margin-bottom: 20px; min-height: 42px;">${app.description}</p>
            <button class="btn btn-outline" style="width: 100%; display: flex; align-items: center; justify-content: center; gap: 8px;" onclick="window.open('${app.url}', '_blank')">
              Open App <span class="material-symbols-outlined" style="font-size: 18px;">arrow_forward</span>
            </button>
          </div>
        `).join('')}
      </div>
    `;
  }
  content.innerHTML = html || '<p style="text-align: center; color: var(--color-on-surface-variant); margin-top: 40px;">No apps found matching your search.</p>';
}

function renderPricing(container) {
  container.innerHTML = `
    <div class="container" style="text-align: center; padding-top: 60px;">
      <h1 style="font-size: 40px; margin-bottom: 20px;">Simple, Transparent Pricing</h1>
      <p style="color: var(--color-on-surface-variant); margin-bottom: 40px;">Choose the plan that fits your organization's needs.</p>
      
      <div style="display: flex; justify-content: center; align-items: center; gap: 20px; margin-bottom: 50px; background: #f0f0f0; width: fit-content; margin-left: auto; margin-right: auto; padding: 5px; border-radius: 30px;">
        <button id="toggle-monthly" class="btn" style="background: white; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">Monthly</button>
        <button id="toggle-annual" class="btn" style="background: transparent;">Annual <span style="font-size: 10px; color: var(--color-secondary); font-weight: 800;">-20%</span></button>
      </div>

      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; align-items: flex-start;">
        <div class="card">
          <h3>Starter</h3>
          <p style="font-size: 14px; color: var(--color-on-surface-variant); margin-top: 10px;">For individuals</p>
          <div style="font-size: 48px; font-weight: 700; margin: 30px 0;"><span class="price-val">$19</span><span style="font-size: 16px; font-weight: 400; color: var(--color-on-surface-variant);">/mo</span></div>
          <ul style="list-style: none; text-align: left; margin-bottom: 30px; font-size: 14px;">
            <li style="margin-bottom: 10px;"><span class="material-symbols-outlined" style="font-size: 16px; color: #4caf50; vertical-align: middle;">check_circle</span> Up to 5 Active Apps</li>
            <li style="margin-bottom: 10px;"><span class="material-symbols-outlined" style="font-size: 16px; color: #4caf50; vertical-align: middle;">check_circle</span> Basic Admin Access</li>
          </ul>
          <button class="btn btn-outline" style="width: 100%;">Get Started</button>
        </div>
        <div class="card" style="border-color: var(--color-secondary); border-width: 2px; transform: scale(1.05);">
          <div style="position: absolute; top: -12px; left: 50%; transform: translateX(-50%); background: var(--color-secondary); color: white; font-size: 12px; padding: 2px 12px; border-radius: 10px;">MOST POPULAR</div>
          <h3>Professional</h3>
          <p style="font-size: 14px; color: var(--color-on-surface-variant); margin-top: 10px;">For growing teams</p>
          <div style="font-size: 48px; font-weight: 700; margin: 30px 0;"><span class="price-val">$49</span><span style="font-size: 16px; font-weight: 400; color: var(--color-on-surface-variant);">/mo</span></div>
          <ul style="list-style: none; text-align: left; margin-bottom: 30px; font-size: 14px;">
            <li style="margin-bottom: 10px;"><span class="material-symbols-outlined" style="font-size: 16px; color: #4caf50; vertical-align: middle;">check_circle</span> Unlimited Active Apps</li>
            <li style="margin-bottom: 10px;"><span class="material-symbols-outlined" style="font-size: 16px; color: #4caf50; vertical-align: middle;">check_circle</span> Custom Categories</li>
            <li style="margin-bottom: 10px;"><span class="material-symbols-outlined" style="font-size: 16px; color: #4caf50; vertical-align: middle;">check_circle</span> Priority Support</li>
          </ul>
          <button class="btn btn-secondary" style="width: 100%;">Get Started</button>
        </div>
        <div class="card">
          <h3>Enterprise</h3>
          <p style="font-size: 14px; color: var(--color-on-surface-variant); margin-top: 10px;">For institutions</p>
          <div style="font-size: 48px; font-weight: 700; margin: 30px 0;">Custom</div>
          <ul style="list-style: none; text-align: left; margin-bottom: 30px; font-size: 14px;">
            <li style="margin-bottom: 10px;"><span class="material-symbols-outlined" style="font-size: 16px; color: #4caf50; vertical-align: middle;">check_circle</span> Dedicated Manager</li>
            <li style="margin-bottom: 10px;"><span class="material-symbols-outlined" style="font-size: 16px; color: #4caf50; vertical-align: middle;">check_circle</span> Custom SLA</li>
          </ul>
          <button class="btn btn-outline" style="width: 100%;">Contact Sales</button>
        </div>
      </div>
    </div>
  `;
  
  const tMonthly = document.getElementById('toggle-monthly');
  const tAnnual = document.getElementById('toggle-annual');
  const prices = document.querySelectorAll('.price-val');
  
  tAnnual.onclick = () => {
    tAnnual.style.background = 'white'; tAnnual.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
    tMonthly.style.background = 'transparent'; tMonthly.style.boxShadow = 'none';
    prices[0].innerText = '$15'; prices[1].innerText = '$39';
  };
  tMonthly.onclick = () => {
    tMonthly.style.background = 'white'; tMonthly.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
    tAnnual.style.background = 'transparent'; tAnnual.style.boxShadow = 'none';
    prices[0].innerText = '$19'; prices[1].innerText = '$49';
  };
}

function renderAdmin(container) {
  container.innerHTML = `
    <div class="container" style="padding-top: 40px;">
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 30px;">
        <h1>Admin Dashboard</h1>
        <button class="btn btn-primary" onclick="showAddAppForm()">+ New Link</button>
      </div>
      
      <div id="admin-form-container" class="hidden" style="background: white; padding: 30px; border-radius: 12px; border: 1px solid var(--color-outline-variant); margin-bottom: 40px;">
        <h3>Add New Workflow Link</h3>
        <form id="add-app-form" style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 20px;">
          <div>
            <label style="display: block; font-size: 12px; margin-bottom: 5px;">App Name</label>
            <input type="text" name="name" required style="width: 100%; padding: 8px; border: 1px solid var(--color-outline-variant); border-radius: 4px;">
          </div>
          <div>
            <label style="display: block; font-size: 12px; margin-bottom: 5px;">Category</label>
            <select name="category" style="width: 100%; padding: 8px; border: 1px solid var(--color-outline-variant); border-radius: 4px;">
              ${state.categories.map(c => `<option value="${c}">${c}</option>`).join('')}
            </select>
          </div>
          <div style="grid-column: span 2;">
            <label style="display: block; font-size: 12px; margin-bottom: 5px;">Description</label>
            <textarea name="description" required style="width: 100%; padding: 8px; border: 1px solid var(--color-outline-variant); border-radius: 4px; height: 60px;"></textarea>
          </div>
          <div>
            <label style="display: block; font-size: 12px; margin-bottom: 5px;">URL</label>
            <input type="url" name="url" required style="width: 100%; padding: 8px; border: 1px solid var(--color-outline-variant); border-radius: 4px;">
          </div>
          <div style="display: flex; align-items: flex-end; gap: 10px;">
            <button type="submit" class="btn btn-secondary" style="flex: 1;">Save App</button>
            <button type="button" class="btn btn-outline" onclick="hideAddAppForm()">Cancel</button>
          </div>
        </form>
      </div>

      <div style="background: white; padding: 0; border-radius: 12px; border: 1px solid var(--color-outline-variant); overflow: hidden;">
        <table style="width: 100%; border-collapse: collapse;">
          <thead style="background: var(--color-surface-container-low);">
            <tr style="text-align: left;">
              <th style="padding: 15px;">App Name</th>
              <th style="padding: 15px;">Category</th>
              <th style="padding: 15px;">Status</th>
              <th style="padding: 15px; text-align: right;">Actions</th>
            </tr>
          </thead>
          <tbody>
            ${state.apps.map(app => `
              <tr style="border-top: 1px solid var(--color-outline-variant);">
                <td style="padding: 15px; font-weight: 600;">${app.name}</td>
                <td style="padding: 15px;">${app.category}</td>
                <td style="padding: 15px;"><span style="font-size: 11px; background: #eee; padding: 2px 8px; border-radius: 4px;">${app.status}</span></td>
                <td style="padding: 15px; text-align: right;">
                  <button class="material-symbols-outlined" style="color: #ba1a1a; cursor: pointer; background: none; border: none;" onclick="deleteApp(${app.id})">delete</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

window.showAddAppForm = () => {
  document.getElementById('admin-form-container').classList.remove('hidden');
  document.getElementById('add-app-form').onsubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newApp = {
      id: Date.now(),
      name: formData.get('name'),
      category: formData.get('category'),
      description: formData.get('description'),
      url: formData.get('url'),
      status: 'Active'
    };
    state.apps.push(newApp);
    localStorage.setItem('wh_apps', JSON.stringify(state.apps));
    render();
  };
};

window.hideAddAppForm = () => {
  document.getElementById('admin-form-container').classList.add('hidden');
};

window.deleteApp = (id) => {
  if (confirm('Delete this app?')) {
    state.apps = state.apps.filter(app => app.id !== id);
    localStorage.setItem('wh_apps', JSON.stringify(state.apps));
    render();
  }
};
