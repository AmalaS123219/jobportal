// Demo job data
const JOBS = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "PixelWorks Technologies",
    location: "Bengaluru",
    category: "IT & Software",
    type: "Full Time",
    experience: "3-5",
    salary: 1600000,
    posted: "2025-08-10"
  },
  {
    id: 2,
    title: "UI/UX Designer",
    company: "PixelWorks Technologies",
    location: "Remote",
    category: "Design",
    type: "Remote",
    experience: "1-3",
    salary: 1200000,
    posted: "2025-08-08"
  },
  {
    id: 3,
    title: "Digital Marketing Executive",
    company: "BrandNest",
    location: "Chennai",
    category: "Marketing",
    type: "Full Time",
    experience: "0-1",
    salary: 600000,
    posted: "2025-08-06"
  },
  {
    id: 4,
    title: "Sales Associate",
    company: "QuickKart",
    location: "Hyderabad",
    category: "Sales",
    type: "Part Time",
    experience: "1-3",
    salary: 450000,
    posted: "2025-08-05"
  },
  {
    id: 5,
    title: "HR Generalist",
    company: "PeopleFirst",
    location: "Pune",
    category: "HR",
    type: "Full Time",
    experience: "3-5",
    salary: 900000,
    posted: "2025-08-03"
  },
  {
    id: 6,
    title: "Backend Engineer",
    company: "PixelWorks Technologies",
    location: "Hyderabad",
    category: "IT & Software",
    type: "Full Time",
    experience: "5+",
    salary: 2200000,
    posted: "2025-08-01"
  }
];

// AOS
AOS.init({
  once: true,
  duration: 700,
  easing: 'ease-out'
});

// Elements
const jobsContainer = document.getElementById('jobsContainer');
const jobCount = document.getElementById('jobCount');
const keywordEl = document.getElementById('keyword');
const locationEl = document.getElementById('location');
const categoryEl = document.getElementById('category');
const expFilterEl = document.getElementById('expFilter');
const salaryRangeEl = document.getElementById('salaryRange');
const salaryValEl = document.getElementById('salaryVal');
const sortSelectEl = document.getElementById('sortSelect');
const clearFiltersBtn = document.getElementById('clearFilters');
const searchBtn = document.getElementById('searchBtn');

if (salaryRangeEl && salaryValEl) {
  salaryRangeEl.value = 3000000;
  salaryValEl.textContent = `₹ ${Number(salaryRangeEl.value).toLocaleString('en-IN')}`;
  salaryRangeEl.addEventListener('input', () => {
    salaryValEl.textContent = `₹ ${Number(salaryRangeEl.value).toLocaleString('en-IN')}`;
    render();
  });
}

function matchesFilters(job){
  const kw = (keywordEl?.value || '').toLowerCase().trim();
  const loc = (locationEl?.value || '').toLowerCase().trim();
  const cat = (categoryEl?.value || '').trim();
  const exp = (expFilterEl?.value || '').trim();
  const maxSalary = Number(salaryRangeEl?.value || 3000000);

  // Job types
  const types = [];
  const tFull = document.getElementById('typeFull');
  const tPart = document.getElementById('typePart');
  const tRemote = document.getElementById('typeRemote');
  if (tFull?.checked) types.push('Full Time');
  if (tPart?.checked) types.push('Part Time');
  if (tRemote?.checked) types.push('Remote');

  let ok = true;
  if (kw) {
    ok = ok && (job.title.toLowerCase().includes(kw) || job.company.toLowerCase().includes(kw));
  }
  if (loc) ok = ok && job.location.toLowerCase().includes(loc);
  if (cat) ok = ok && job.category === cat;
  if (exp) {
    if (exp === '0-1') ok = ok && (job.experience === '0-1');
    if (exp === '1-3') ok = ok && (job.experience === '1-3');
    if (exp === '3-5') ok = ok && (job.experience === '3-5');
    if (exp === '5+') ok = ok && (job.experience === '5+');
  }
  if (types.length) ok = ok && types.includes(job.type);
  ok = ok && job.salary <= maxSalary;

  return ok;
}

function sortJobs(list){
  const val = sortSelectEl?.value || 'newest';
  const copy = [...list];
  if (val === 'newest') {
    copy.sort((a,b)=> new Date(b.posted) - new Date(a.posted));
  } else if (val === 'salaryHigh') {
    copy.sort((a,b)=> b.salary - a.salary);
  } else if (val === 'salaryLow') {
    copy.sort((a,b)=> a.salary - b.salary);
  }
  return copy;
}

function jobBadge(category){
  const map = {
    "IT & Software": "primary",
    "Design": "success",
    "Marketing": "warning",
    "Sales": "secondary",
    "HR": "info"
  };
  return map[category] || "dark";
}

function render(){
  if (!jobsContainer) return;
  let list = JOBS.filter(matchesFilters);
  list = sortJobs(list);
  jobsContainer.innerHTML = '';
  list.forEach(job => {
    const col = document.createElement('div');
    col.className = 'col-12';
    col.innerHTML = `
      <div class="card job-card shadow-sm p-3">
        <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
          <div>
            <h5 class="mb-1">${job.title}</h5>
            <div class="text-muted small mb-1"><i class="fa-solid fa-building me-1"></i>${job.company} • <i class="fa-solid fa-location-dot ms-2 me-1"></i>${job.location}</div>
            <div class="d-flex flex-wrap gap-2">
              <span class="badge text-bg-${jobBadge(job.category)}">${job.category}</span>
              <span class="badge text-bg-light border">${job.type}</span>
              <span class="badge text-bg-light border">${job.experience} yrs</span>
              <span class="badge text-bg-light border">₹${job.salary.toLocaleString('en-IN')}</span>
            </div>
          </div>
          <div class="d-flex gap-2">
            <a href="job-description.html" class="btn btn-outline-secondary">Details</a>
            <button class="btn btn-primary" data-job="${job.id}" data-bs-toggle="modal" data-bs-target="#applyModal">Quick Apply</button>
          </div>
        </div>
      </div>
    `;
    jobsContainer.appendChild(col);
  });
  if (jobCount) jobCount.textContent = `(${list.length})`;
}

['input','change'].forEach(evt=>{
  keywordEl?.addEventListener(evt, render);
  locationEl?.addEventListener(evt, render);
  categoryEl?.addEventListener(evt, render);
  expFilterEl?.addEventListener(evt, render);
  sortSelectEl?.addEventListener(evt, render);
});
document.getElementById('typeFull')?.addEventListener('change', render);
document.getElementById('typePart')?.addEventListener('change', render);
document.getElementById('typeRemote')?.addEventListener('change', render);
document.getElementById('clearFilters')?.addEventListener('click', ()=>{
  keywordEl.value = '';
  locationEl.value = '';
  categoryEl.value = '';
  expFilterEl.value = '';
  document.getElementById('typeFull').checked = false;
  document.getElementById('typePart').checked = false;
  document.getElementById('typeRemote').checked = false;
  salaryRangeEl.value = 3000000;
  salaryValEl.textContent = `₹ ${Number(salaryRangeEl.value).toLocaleString('en-IN')}`;
  sortSelectEl.value = 'newest';
  render();
});
document.getElementById('searchBtn')?.addEventListener('click', render);

// Quick Apply (modal) submission demo
const quickApplyForm = document.getElementById('quickApplyForm');
quickApplyForm?.addEventListener('submit', (e)=>{
  e.preventDefault();
  alert('Application submitted (demo).');
  quickApplyForm.reset();
  const modal = bootstrap.Modal.getInstance(document.getElementById('applyModal'));
  modal?.hide();
});

// Initial render
render();
