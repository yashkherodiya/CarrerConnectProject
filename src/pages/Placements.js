import React, { useState, useEffect } from "react";
import "./Placements.css";

const Placements = () => {
  const [placements, setPlacements] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [filters, setFilters] = useState({
    workType: [],
    jobType: [],
    experience: [],
    salary: [],
    search: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("mostRelevant");
  const itemsPerPage = 6;

  // ✅ Dummy placement data with enhanced fields
  useEffect(() => {
    const data = [
      {
        id: 1,
        title: "Software Development Engineer",
        company: "Microsoft",
        logo: "https://cdn-icons-png.flaticon.com/512/732/732221.png",
        location: "Bangalore",
        workType: "Hybrid",
        jobType: "Full-time",
        experience: "2-4 years",
        salary: "₹18-25 LPA",
        posted: "2025-01-20",
        description: "Design, develop and test software systems for cloud services. Work on cutting-edge technologies and collaborate with global teams.",
        skills: ["Java", "Spring Boot", "AWS", "Microservices", "Docker"],
        applicationDeadline: "2025-02-15",
        vacancies: 5
      },
      {
        id: 2,
        title: "Data Scientist",
        company: "Google",
        logo: "https://cdn-icons-png.flaticon.com/512/300/300221.png",
        location: "Hyderabad",
        workType: "On-site",
        jobType: "Full-time",
        experience: "3-5 years",
        salary: "₹22-30 LPA",
        posted: "2025-01-22",
        description: "Build machine learning models and analyze large datasets to drive business decisions. Work on innovative AI solutions.",
        skills: ["Python", "TensorFlow", "SQL", "Machine Learning", "Big Data"],
        applicationDeadline: "2025-02-20",
        vacancies: 3
      },
      {
        id: 3,
        title: "Frontend Developer",
        company: "Amazon",
        logo: "https://cdn-icons-png.flaticon.com/512/906/906794.png",
        location: "Chennai",
        workType: "Remote",
        jobType: "Full-time",
        experience: "1-3 years",
        salary: "₹12-18 LPA",
        posted: "2025-01-19",
        description: "Create responsive web applications using modern frameworks. Collaborate with UX designers and backend developers.",
        skills: ["React", "JavaScript", "TypeScript", "CSS", "Redux"],
        applicationDeadline: "2025-02-10",
        vacancies: 8
      },
      {
        id: 4,
        title: "Product Manager",
        company: "Flipkart",
        logo: "https://cdn-icons-png.flaticon.com/512/882/882702.png",
        location: "Bangalore",
        workType: "On-site",
        jobType: "Full-time",
        experience: "4-6 years",
        salary: "₹25-35 LPA",
        posted: "2025-01-18",
        description: "Lead product strategy and roadmap. Work with cross-functional teams to deliver exceptional user experiences.",
        skills: ["Product Strategy", "Agile", "User Research", "Analytics", "Leadership"],
        applicationDeadline: "2025-02-28",
        vacancies: 2
      },
      {
        id: 5,
        title: "DevOps Engineer",
        company: "Infosys",
        logo: "https://cdn-icons-png.flaticon.com/512/882/882706.png",
        location: "Pune",
        workType: "Hybrid",
        jobType: "Full-time",
        experience: "2-4 years",
        salary: "₹15-22 LPA",
        posted: "2025-01-23",
        description: "Implement and maintain CI/CD pipelines. Ensure system reliability and automate deployment processes.",
        skills: ["AWS", "Docker", "Kubernetes", "Jenkins", "Linux"],
        applicationDeadline: "2025-02-25",
        vacancies: 6
      },
      {
        id: 6,
        title: "UX Designer",
        company: "Adobe",
        logo: "https://cdn-icons-png.flaticon.com/512/906/906794.png",
        location: "Noida",
        workType: "Remote",
        jobType: "Full-time",
        experience: "3-5 years",
        salary: "₹16-24 LPA",
        posted: "2025-01-25",
        description: "Design intuitive user interfaces and create engaging user experiences for creative software products.",
        skills: ["Figma", "UI/UX", "Prototyping", "User Research", "Design Systems"],
        applicationDeadline: "2025-02-18",
        vacancies: 4
      },
      {
        id: 7,
        title: "Backend Developer",
        company: "PayPal",
        logo: "https://cdn-icons-png.flaticon.com/512/882/882705.png",
        location: "Chennai",
        workType: "On-site",
        jobType: "Full-time",
        experience: "2-4 years",
        salary: "₹20-28 LPA",
        posted: "2025-01-21",
        description: "Develop scalable backend systems for payment processing. Ensure security and performance of financial transactions.",
        skills: ["Node.js", "MongoDB", "Redis", "API Design", "Security"],
        applicationDeadline: "2025-02-22",
        vacancies: 5
      },
      {
        id: 8,
        title: "Data Analyst",
        company: "TCS",
        logo: "https://cdn-icons-png.flaticon.com/512/882/882710.png",
        location: "Mumbai",
        workType: "Hybrid",
        jobType: "Full-time",
        experience: "1-3 years",
        salary: "₹10-15 LPA",
        posted: "2025-01-24",
        description: "Analyze business data and create reports to support decision-making. Work with stakeholders across departments.",
        skills: ["SQL", "Excel", "Power BI", "Statistics", "Data Visualization"],
        applicationDeadline: "2025-02-12",
        vacancies: 10
      },
      {
        id: 9,
        title: "Full Stack Developer",
        company: "Netflix",
        logo: "https://cdn-icons-png.flaticon.com/512/732/732228.png",
        location: "Bangalore",
        workType: "Remote",
        jobType: "Full-time",
        experience: "3-5 years",
        salary: "₹28-40 LPA",
        posted: "2025-01-26",
        description: "Build end-to-end features for streaming platform. Work on both frontend and backend technologies.",
        skills: ["React", "Node.js", "GraphQL", "AWS", "TypeScript"],
        applicationDeadline: "2025-03-01",
        vacancies: 3
      },
      {
        id: 10,
        title: "Cloud Architect",
        company: "IBM",
        logo: "https://cdn-icons-png.flaticon.com/512/882/882715.png",
        location: "Delhi",
        workType: "Hybrid",
        jobType: "Full-time",
        experience: "5-8 years",
        salary: "₹35-50 LPA",
        posted: "2025-01-27",
        description: "Design and implement cloud infrastructure solutions. Lead cloud migration projects and ensure best practices.",
        skills: ["AWS", "Azure", "Cloud Security", "Terraform", "Architecture"],
        applicationDeadline: "2025-03-05",
        vacancies: 2
      }
    ];
    setPlacements(data);
    setFiltered(data);
  }, []);

  // ✅ Helper: time ago
  const getTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Posted yesterday';
    if (diffDays < 7) return `Posted ${diffDays} days ago`;
    if (diffDays < 30) return `Posted ${Math.ceil(diffDays / 7)} week${Math.ceil(diffDays / 7) > 1 ? 's' : ''} ago`;
    return `Posted ${Math.ceil(diffDays / 30)} month${Math.ceil(diffDays / 30) > 1 ? 's' : ''} ago`;
  };

  // ✅ Helper: days until deadline
  const getDaysUntilDeadline = (deadlineString) => {
    const deadline = new Date(deadlineString);
    const now = new Date();
    const diffTime = deadline - now;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Closed';
    if (diffDays === 0) return 'Last day';
    if (diffDays === 1) return '1 day left';
    return `${diffDays} days left`;
  };

  // ✅ Handle filter changes
  const handleFilterChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (type === 'checkbox') {
      setFilters(prev => ({
        ...prev,
        [name]: checked 
          ? [...prev[name], value]
          : prev[name].filter(item => item !== value)
      }));
    } else {
      setFilters(prev => ({ ...prev, [name]: value }));
    }
  };

  // ✅ Handle sort changes
  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  // ✅ Apply filters and sorting
  useEffect(() => {
    let result = [...placements];
    
    // Search filter
    if (filters.search) {
      result = result.filter(i =>
        i.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        i.company.toLowerCase().includes(filters.search.toLowerCase()) ||
        i.skills.some(skill => skill.toLowerCase().includes(filters.search.toLowerCase()))
      );
    }
    
    // Work type filter
    if (filters.workType.length > 0) {
      result = result.filter(i => filters.workType.includes(i.workType.toLowerCase().replace('-', '')));
    }
    
    // Job type filter
    if (filters.jobType.length > 0) {
      result = result.filter(i => filters.jobType.includes(i.jobType.toLowerCase().replace('-', '')));
    }
    
    // Experience filter
    if (filters.experience.length > 0) {
      result = result.filter(i => {
        const expLevel = i.experience.split(' ')[0]; // Get the first number from experience range
        return filters.experience.includes(expLevel.toLowerCase());
      });
    }
    
    // Salary filter
    if (filters.salary.length > 0) {
      result = result.filter(i => {
        const minSalary = parseInt(i.salary.split('-')[0].replace(/[^\d]/g, ''));
        return filters.salary.some(range => {
          const threshold = parseInt(range);
          return minSalary >= threshold;
        });
      });
    }
    
    // Sorting
    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.posted) - new Date(a.posted));
        break;
      case 'highestSalary':
        result.sort((a, b) => {
          const salaryA = parseInt(a.salary.split('-')[0].replace(/[^\d]/g, ''));
          const salaryB = parseInt(b.salary.split('-')[0].replace(/[^\d]/g, ''));
          return salaryB - salaryA;
        });
        break;
      case 'mostRelevant':
      default:
        result.sort((a, b) => new Date(b.posted) - new Date(a.posted));
        break;
    }
    
    setFiltered(result);
    setCurrentPage(1);
  }, [filters, sortBy, placements]);

  // ✅ Reset all filters
  const resetAllFilters = () => {
    setFilters({
      workType: [],
      jobType: [],
      experience: [],
      salary: [],
      search: "",
    });
    setSortBy("mostRelevant");
    document.getElementById("searchInput").value = "";
    document.getElementById("filterForm").reset();
  };

  // ✅ Pagination logic
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // ✅ Bookmark toggle
  const toggleBookmark = (id) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  // ✅ Apply / View Details
  const applyToPlacement = (placement) => {
    alert(
      `Applying to: ${placement.title} at ${placement.company}\n\nThis would typically redirect to an application form.`
    );
  };

  const showDetails = (placement) => {
    alert(
      `Job Details:\n\nPosition: ${placement.title}\nCompany: ${placement.company}\nLocation: ${placement.location}\nType: ${placement.workType}\nSalary: ${placement.salary}\nExperience: ${placement.experience}\nVacancies: ${placement.vacancies}\nDeadline: ${new Date(placement.applicationDeadline).toLocaleDateString()}\n\nDescription: ${placement.description}\n\nSkills: ${placement.skills.join(", ")}`
    );
  };

  return (
    <div className="placements-container">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h2 className="header-title">Discover Your Dream Career</h2>
          <p className="header-subtitle">Find full-time opportunities that match your skills and aspirations</p>
          
          {/* Search Bar */}
          <div className="search-container">
            <div className="search-input-container">
              <i className="fas fa-search search-icon"></i>
              <input
                type="text"
                id="searchInput"
                name="search"
                placeholder="Search by role, company, or skill..."
                onChange={handleFilterChange}
                className="search-input"
              />
            </div>
            <button className="search-btn">Search</button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {/* Filters Sidebar */}
        <aside className="filters-sidebar">
          <form id="filterForm">
            <h3 className="filters-title">
              <i className="fas fa-filter"></i>Filters
            </h3>
            
            {/* Work Type Filter */}
            <div className="filter-group">
              <h4 className="filter-group-title">Work Type</h4>
              <div className="filter-options">
                <label className="filter-option">
                  <input 
                    type="checkbox" 
                    name="workType" 
                    value="remote" 
                    className="filter-checkbox"
                    onChange={handleFilterChange}
                  />
                  <span className="filter-label">Remote</span>
                </label>
                <label className="filter-option">
                  <input 
                    type="checkbox" 
                    name="workType" 
                    value="onsite" 
                    className="filter-checkbox"
                    onChange={handleFilterChange}
                  />
                  <span className="filter-label">On-site</span>
                </label>
                <label className="filter-option">
                  <input 
                    type="checkbox" 
                    name="workType" 
                    value="hybrid" 
                    className="filter-checkbox"
                    onChange={handleFilterChange}
                  />
                  <span className="filter-label">Hybrid</span>
                </label>
              </div>
            </div>
            
            {/* Job Type Filter */}
            <div className="filter-group">
              <h4 className="filter-group-title">Job Type</h4>
              <div className="filter-options">
                <label className="filter-option">
                  <input 
                    type="checkbox" 
                    name="jobType" 
                    value="fulltime" 
                    className="filter-checkbox"
                    onChange={handleFilterChange}
                  />
                  <span className="filter-label">Full-time</span>
                </label>
                <label className="filter-option">
                  <input 
                    type="checkbox" 
                    name="jobType" 
                    value="contract" 
                    className="filter-checkbox"
                    onChange={handleFilterChange}
                  />
                  <span className="filter-label">Contract</span>
                </label>
              </div>
            </div>
            
            {/* Experience Level */}
            <div className="filter-group">
              <h4 className="filter-group-title">Experience Level</h4>
              <div className="filter-options">
                <label className="filter-option">
                  <input 
                    type="checkbox" 
                    name="experience" 
                    value="1" 
                    className="filter-checkbox"
                    onChange={handleFilterChange}
                  />
                  <span className="filter-label">Entry Level (0-2 years)</span>
                </label>
                <label className="filter-option">
                  <input 
                    type="checkbox" 
                    name="experience" 
                    value="2" 
                    className="filter-checkbox"
                    onChange={handleFilterChange}
                  />
                  <span className="filter-label">Mid Level (2-4 years)</span>
                </label>
                <label className="filter-option">
                  <input 
                    type="checkbox" 
                    name="experience" 
                    value="5" 
                    className="filter-checkbox"
                    onChange={handleFilterChange}
                  />
                  <span className="filter-label">Senior Level (5+ years)</span>
                </label>
              </div>
            </div>

            {/* Salary Range */}
            <div className="filter-group">
              <h4 className="filter-group-title">Minimum Salary</h4>
              <div className="filter-options">
                <label className="filter-option">
                  <input 
                    type="checkbox" 
                    name="salary" 
                    value="1000000" 
                    className="filter-checkbox"
                    onChange={handleFilterChange}
                  />
                  <span className="filter-label">₹10 LPA+</span>
                </label>
                <label className="filter-option">
                  <input 
                    type="checkbox" 
                    name="salary" 
                    value="1500000" 
                    className="filter-checkbox"
                    onChange={handleFilterChange}
                  />
                  <span className="filter-label">₹15 LPA+</span>
                </label>
                <label className="filter-option">
                  <input 
                    type="checkbox" 
                    name="salary" 
                    value="2000000" 
                    className="filter-checkbox"
                    onChange={handleFilterChange}
                  />
                  <span className="filter-label">₹20 LPA+</span>
                </label>
                <label className="filter-option">
                  <input 
                    type="checkbox" 
                    name="salary" 
                    value="3000000" 
                    className="filter-checkbox"
                    onChange={handleFilterChange}
                  />
                  <span className="filter-label">₹30 LPA+</span>
                </label>
              </div>
            </div>
            
            <button type="button" className="filter-btn">
              Apply Filters
            </button>
            <button type="button" className="filter-reset" onClick={resetAllFilters}>
              Reset Filters
            </button>
          </form>
        </aside>

        {/* Placement Listings */}
        <section className="placements-section">
          <div className="section-header">
            <div>
              <h3 className="section-title">Featured Job Opportunities</h3>
              <p className="results-count">Showing {filtered.length} job{filtered.length !== 1 ? 's' : ''}</p>
            </div>
            <div className="sort-container">
              <span className="sort-label">Sort by:</span>
              <select 
                id="sortSelect" 
                className="sort-select"
                value={sortBy}
                onChange={handleSortChange}
              >
                <option value="mostRelevant">Most Relevant</option>
                <option value="newest">Newest</option>
                <option value="highestSalary">Highest Salary</option>
              </select>
            </div>
          </div>
          
          <div className="placements-grid">
            {paginated.length > 0 ? (
              paginated.map((job) => (
                <div key={job.id} className="placement-card">
                  <div className="card-header">
                    <img src={job.logo} alt={job.company} className="company-logo" />
                    <div className="card-title-container">
                      <h3 className="card-title">{job.title}</h3>
                      <p className="card-company">{job.company}</p>
                      <div className="card-location">
                        <i className="fas fa-map-marker-alt"></i>
                        <span>{job.location} • {job.workType}</span>
                      </div>
                    </div>
                    <button 
                      className={`bookmark-btn ${bookmarks.includes(job.id) ? 'active' : ''}`}
                      onClick={() => toggleBookmark(job.id)}
                    >
                      <i className={`${bookmarks.includes(job.id) ? 'fas' : 'far'} fa-bookmark`}></i>
                    </button>
                  </div>
                  
                  <p className="card-description">{job.description}</p>
                  
                  <div className="skills-container">
                    <div className="skills-list">
                      {job.skills.map((skill, index) => (
                        <span key={index} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="placement-details">
                    <div className="detail-item">
                      <i className="fas fa-briefcase"></i>
                      <span>{job.experience}</span>
                    </div>
                    <div className="detail-item">
                      <i className="fas fa-users"></i>
                      <span>{job.vacancies} vacancies</span>
                    </div>
                    <div className="detail-item deadline">
                      <i className="fas fa-clock"></i>
                      <span>{getDaysUntilDeadline(job.applicationDeadline)}</span>
                    </div>
                  </div>
                  
                  <div className="card-tags">
                    <span className="work-type-tag">{job.workType}</span>
                    <span className="job-type-tag">{job.jobType}</span>
                    <span className="salary-tag">{job.salary}</span>
                  </div>
                  
                  <div className="card-footer">
                    <div className="posted-date">
                      <i className="far fa-clock"></i>
                      {getTimeAgo(job.posted)}
                    </div>
                    <div className="card-actions">
                      <button
                        onClick={() => applyToPlacement(job)}
                        className="apply-btn"
                      >
                        Apply Now
                      </button>
                      <button
                        onClick={() => showDetails(job)}
                        className="details-btn"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-placements">
                <p>No jobs found. Try adjusting your filters.</p>
              </div>
            )}
          </div>
          
          {/* Pagination */}
          {filtered.length > itemsPerPage && (
            <div className="pagination-container">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="pagination-btn"
              >
                <i className="fas fa-chevron-left"></i>
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`page-btn ${currentPage === i + 1 ? "active" : ""}`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="pagination-btn"
              >
                <i className="fas fa-chevron-right"></i>
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-grid">
            <div>
              <h3 className="footer-brand">CareerConnect</h3>
              <p className="footer-description">
                Connecting talented professionals with top companies for career growth opportunities.
              </p>
            </div>
            <div>
              <h4 className="footer-heading">Quick Links</h4>
              <div className="footer-links">
                <a href="#" className="footer-link">Home</a>
                <a href="#" className="footer-link">Internships</a>
                <a href="#" className="footer-link">Placements</a>
                <a href="#" className="footer-link">About Us</a>
              </div>
            </div>
            <div>
              <h4 className="footer-heading">Resources</h4>
              <div className="footer-links">
                <a href="#" className="footer-link">Career Guide</a>
                <a href="#" className="footer-link">Resume Tips</a>
                <a href="#" className="footer-link">Interview Prep</a>
                <a href="#" className="footer-link">Blog</a>
              </div>
            </div>
            <div>
              <h4 className="footer-heading">Contact Us</h4>
              <div className="footer-contact">
                <div className="contact-item">
                  <i className="fas fa-envelope"></i>
                  <span>contact@careerconnect.com</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-phone"></i>
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>San Francisco, CA</span>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 CareerConnect | All Rights Reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Placements;