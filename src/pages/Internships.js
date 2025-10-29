import React, { useState, useEffect } from "react";
import "./Internships.css";

const Internships = () => {
  const [internships, setInternships] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [filters, setFilters] = useState({
    workType: [],
    jobType: [],
    experience: [],
    search: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("mostRelevant");
  const itemsPerPage = 6;

  // ✅ Dummy internship data with enhanced fields
  useEffect(() => {
    const data = [
      {
        id: 1,
        title: "Web Developer Intern",
        company: "TechVerse Solutions",
        logo: "https://cdn-icons-png.flaticon.com/512/1006/1006771.png",
        location: "Udaipur",
        workType: "Remote",
        jobType: "Full-time",
        duration: "3 months",
        salary: "₹10,000/month",
        posted: "2025-01-20",
        description: "Assist in web development using React and Node.js. Gain hands-on experience with modern web technologies and collaborate with senior developers.",
        skills: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
        experience: "Entry Level"
      },
      {
        id: 2,
        title: "Data Analyst Intern",
        company: "Insight Labs",
        logo: "https://cdn-icons-png.flaticon.com/512/2103/2103655.png",
        location: "Mumbai",
        workType: "On-site",
        jobType: "Full-time",
        duration: "6 months",
        salary: "₹15,000/month",
        posted: "2025-01-22",
        description: "Analyze datasets and create dashboards using Power BI. Work with large datasets to derive business insights and support decision-making.",
        skills: ["SQL", "Power BI", "Excel", "Python", "Statistics"],
        experience: "Entry Level"
      },
      {
        id: 3,
        title: "Machine Learning Intern",
        company: "AI Innovators",
        logo: "https://cdn-icons-png.flaticon.com/512/2103/2103677.png",
        location: "Bangalore",
        workType: "Hybrid",
        jobType: "Full-time",
        duration: "4 months",
        salary: "₹12,000/month",
        posted: "2025-01-19",
        description: "Build and test ML models using Python and TensorFlow. Collaborate with data scientists on real-world AI projects and model deployment.",
        skills: ["Python", "TensorFlow", "Pandas", "Scikit-learn", "Deep Learning"],
        experience: "Intermediate"
      },
      {
        id: 4,
        title: "UI/UX Designer Intern",
        company: "Design Studio",
        logo: "https://cdn-icons-png.flaticon.com/512/1006/1006771.png",
        location: "Delhi",
        workType: "Remote",
        jobType: "Part-time",
        duration: "2 months",
        salary: "₹8,000/month",
        posted: "2025-01-18",
        description: "Design modern UI/UX for mobile and web applications. Create wireframes, prototypes, and collaborate with development teams.",
        skills: ["Figma", "Canva", "Adobe XD", "Prototyping", "User Research"],
        experience: "Entry Level"
      },
      {
        id: 5,
        title: "Content Writing Intern",
        company: "WordWeavers",
        logo: "https://cdn-icons-png.flaticon.com/512/1006/1006771.png",
        location: "Pune",
        workType: "Remote",
        jobType: "Part-time",
        duration: "3 months",
        salary: "₹6,000/month",
        posted: "2025-01-23",
        description: "Write SEO-optimized blogs and website content. Research industry trends and create engaging content for various digital platforms.",
        skills: ["English", "SEO", "Research", "Content Strategy", "WordPress"],
        experience: "Entry Level"
      },
      {
        id: 6,
        title: "Software Engineer Intern",
        company: "CodeWorks",
        logo: "https://cdn-icons-png.flaticon.com/512/1006/1006771.png",
        location: "Hyderabad",
        workType: "On-site",
        jobType: "Full-time",
        duration: "6 months",
        salary: "₹18,000/month",
        posted: "2025-01-25",
        description: "Assist senior engineers in software testing and debugging. Participate in code reviews and contribute to software development lifecycle.",
        skills: ["C++", "OOP", "Git", "Java", "Software Testing"],
        experience: "Intermediate"
      },
      {
        id: 7,
        title: "Mobile App Developer Intern",
        company: "AppCraft Studios",
        logo: "https://cdn-icons-png.flaticon.com/512/1006/1006771.png",
        location: "Chennai",
        workType: "Hybrid",
        jobType: "Full-time",
        duration: "4 months",
        salary: "₹14,000/month",
        posted: "2025-01-21",
        description: "Develop cross-platform mobile applications using React Native. Work on both iOS and Android platforms with modern development tools.",
        skills: ["React Native", "JavaScript", "Mobile Development", "API Integration"],
        experience: "Intermediate"
      },
      {
        id: 8,
        title: "Digital Marketing Intern",
        company: "Growth Hackers",
        logo: "https://cdn-icons-png.flaticon.com/512/1006/1006771.png",
        location: "Gurgaon",
        workType: "Remote",
        jobType: "Part-time",
        duration: "3 months",
        salary: "₹7,000/month",
        posted: "2025-01-24",
        description: "Execute digital marketing campaigns across social media platforms. Analyze campaign performance and optimize for better engagement.",
        skills: ["Social Media", "SEO", "Google Analytics", "Content Creation"],
        experience: "Entry Level"
      }
    ];
    setInternships(data);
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
    let result = [...internships];
    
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
      result = result.filter(i => filters.experience.includes(i.experience.toLowerCase().replace(' ', '')));
    }
    
    // Sorting
    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.posted) - new Date(a.posted));
        break;
      case 'highestPaid':
        result.sort((a, b) => {
          const salaryA = parseInt(a.salary.replace(/[^\d]/g, ''));
          const salaryB = parseInt(b.salary.replace(/[^\d]/g, ''));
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
  }, [filters, sortBy, internships]);

  // ✅ Reset all filters
  const resetAllFilters = () => {
    setFilters({
      workType: [],
      jobType: [],
      experience: [],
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
  const applyToInternship = (internship) => {
    alert(
      `Applying to: ${internship.title} at ${internship.company}\n\nThis would typically redirect to an application form.`
    );
  };

  const showDetails = (internship) => {
    alert(
      `Internship Details:\n\nPosition: ${internship.title}\nCompany: ${internship.company}\nLocation: ${internship.location}\nType: ${internship.workType}\nSalary: ${internship.salary}\n\nDescription: ${internship.description}\n\nSkills: ${internship.skills.join(", ")}`
    );
  };

  return (
    <div className="internships-container">

      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h2 className="header-title">Explore Internship Opportunities</h2>
          <p className="header-subtitle">Find internships that match your skills and career goals</p>
          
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
                    value="parttime" 
                    className="filter-checkbox"
                    onChange={handleFilterChange}
                  />
                  <span className="filter-label">Part-time</span>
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
                    value="entrylevel" 
                    className="filter-checkbox"
                    onChange={handleFilterChange}
                  />
                  <span className="filter-label">Entry Level</span>
                </label>
                <label className="filter-option">
                  <input 
                    type="checkbox" 
                    name="experience" 
                    value="intermediate" 
                    className="filter-checkbox"
                    onChange={handleFilterChange}
                  />
                  <span className="filter-label">Intermediate</span>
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

        {/* Internship Listings */}
        <section className="internships-section">
          <div className="section-header">
            <div>
              <h3 className="section-title">Recommended Internships</h3>
              <p className="results-count">Showing {filtered.length} internship{filtered.length !== 1 ? 's' : ''}</p>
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
                <option value="highestPaid">Highest Paid</option>
              </select>
            </div>
          </div>
          
          <div className="internships-grid">
            {paginated.length > 0 ? (
              paginated.map((i) => (
                <div key={i.id} className="internship-card">
                  <div className="card-header">
                    <img src={i.logo} alt={i.company} className="company-logo" />
                    <div className="card-title-container">
                      <h3 className="card-title">{i.title}</h3>
                      <p className="card-company">{i.company}</p>
                      <div className="card-location">
                        <i className="fas fa-map-marker-alt"></i>
                        <span>{i.location} • {i.workType}</span>
                      </div>
                    </div>
                    <button 
                      className={`bookmark-btn ${bookmarks.includes(i.id) ? 'active' : ''}`}
                      onClick={() => toggleBookmark(i.id)}
                    >
                      <i className={`${bookmarks.includes(i.id) ? 'fas' : 'far'} fa-bookmark`}></i>
                    </button>
                  </div>
                  
                  <p className="card-description">{i.description}</p>
                  
                  <div className="skills-container">
                    <div className="skills-list">
                      {i.skills.map((skill, index) => (
                        <span key={index} className="skill-tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="card-tags">
                    <span className="work-type-tag">{i.workType}</span>
                    <span className="job-type-tag">{i.jobType}</span>
                    <span className="salary-tag">{i.salary}</span>
                  </div>
                  
                  <div className="card-footer">
                    <div className="posted-date">
                      <i className="far fa-clock"></i>
                      {getTimeAgo(i.posted)}
                    </div>
                    <div className="card-actions">
                      <button
                        onClick={() => applyToInternship(i)}
                        className="apply-btn"
                      >
                        Apply Now
                      </button>
                      <button
                        onClick={() => showDetails(i)}
                        className="details-btn"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-internships">
                <p>No internships found. Try adjusting your filters.</p>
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
                Connecting talented students with top companies for internships and career opportunities.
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
                  <span>+91 9660475981</span>
                </div>
                <div className="contact-item">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>Rajasthan, IND</span>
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

export default Internships;