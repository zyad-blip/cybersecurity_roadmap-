// React Component Example for Cybersecurity Roadmap
// This shows how you could potentially integrate React in the future
// without rebuilding the entire website

import React, { useState, useEffect } from 'react';
import roadmapData from './roadmap-data.json';

// Roadmap Stage Component
const RoadmapStage = ({ stage, onTopicClick }) => {
  return (
    <div className="roadmap-stage" data-stage={stage.id}>
      <div className="stage-header">
        <div className={`stage-badge ${stage.badgeClass}`}>
          {stage.name}
        </div>
        <h3 className="stage-title">{stage.title}</h3>
        <p className="stage-description">{stage.description}</p>
      </div>
      <div className="stage-content">
        <div className="topics-grid">
          {stage.topics.map(topic => (
            <TopicCard 
              key={topic.id} 
              topic={topic} 
              onClick={() => onTopicClick(topic)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

// Topic Card Component
const TopicCard = ({ topic, onClick }) => {
  return (
    <div 
      className="topic-card" 
      data-topic={topic.id}
      onClick={onClick}
    >
      <div className="topic-icon">
        <i className={topic.icon}></i>
      </div>
      <h4>{topic.title}</h4>
      <p>{topic.description}</p>
      <div className="topic-resources">
        {topic.resources.map((resource, index) => (
          <span key={index} className="resource-tag">
            {resource.name}
          </span>
        ))}
      </div>
      <div className="topic-meta">
        <span className="estimated-time">{topic.estimatedTime}</span>
        <span className="difficulty">{topic.difficulty}</span>
      </div>
    </div>
  );
};

// Search Component
const SearchComponent = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({
    type: 'all',
    category: 'all',
    difficulty: 'all'
  });

  const handleSearch = () => {
    onSearch({ query, filters });
  };

  return (
    <div className="search-component">
      <div className="search-input-group">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search topics, tools, or resources..."
          className="search-input"
        />
        <button onClick={handleSearch} className="search-btn">
          <i className="fas fa-search"></i>
        </button>
      </div>
      
      <div className="search-filters">
        <select 
          value={filters.type} 
          onChange={(e) => setFilters({...filters, type: e.target.value})}
        >
          <option value="all">All Types</option>
          <option value="topic">Topics</option>
          <option value="resource">Resources</option>
          <option value="tool">Tools</option>
          <option value="certification">Certifications</option>
        </select>
        
        <select 
          value={filters.category} 
          onChange={(e) => setFilters({...filters, category: e.target.value})}
        >
          <option value="all">All Categories</option>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>
      </div>
    </div>
  );
};

// Main Roadmap Component
const CybersecurityRoadmap = () => {
  const [searchResults, setSearchResults] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState(null);

  const handleSearch = ({ query, filters }) => {
    // Search logic using the roadmap data
    let results = [];
    
    if (query.trim()) {
      roadmapData.roadmap.stages.forEach(stage => {
        stage.topics.forEach(topic => {
          if (
            topic.title.toLowerCase().includes(query.toLowerCase()) ||
            topic.description.toLowerCase().includes(query.toLowerCase())
          ) {
            // Apply filters
            if (filters.type !== 'all' && topic.type !== filters.type) return;
            if (filters.category !== 'all' && topic.difficulty !== filters.category) return;
            
            results.push({
              ...topic,
              stage: stage.name,
              stageId: stage.id
            });
          }
        });
      });
    }
    
    setSearchResults(results);
  };

  const handleTopicClick = (topic) => {
    setSelectedTopic(topic);
    // You could show a modal or navigate to a detailed view
    console.log('Selected topic:', topic);
  };

  return (
    <div className="cybersecurity-roadmap">
      {/* Search Component */}
      <SearchComponent onSearch={handleSearch} />
      
      {/* Search Results */}
      {searchResults.length > 0 && (
        <div className="search-results">
          <h3>Search Results ({searchResults.length})</h3>
          <div className="results-grid">
            {searchResults.map((result, index) => (
              <div key={index} className="search-result-item">
                <h4>{result.title}</h4>
                <p>{result.description}</p>
                <span className="stage-badge">{result.stage}</span>
                <button onClick={() => handleTopicClick(result)}>
                  View Details
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {/* Roadmap Stages */}
      <div className="roadmap-container">
        {roadmapData.roadmap.stages.map(stage => (
          <RoadmapStage 
            key={stage.id} 
            stage={stage} 
            onTopicClick={handleTopicClick}
          />
        ))}
      </div>
      
      {/* Selected Topic Modal */}
      {selectedTopic && (
        <div className="topic-modal">
          <div className="modal-content">
            <h2>{selectedTopic.title}</h2>
            <p>{selectedTopic.description}</p>
            <div className="topic-resources">
              <h3>Resources:</h3>
              <ul>
                {selectedTopic.resources.map((resource, index) => (
                  <li key={index}>
                    <a href={resource.url} target="_blank" rel="noopener noreferrer">
                      {resource.name} - {resource.type}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <button onClick={() => setSelectedTopic(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

// Export for use in other components
export default CybersecurityRoadmap;

// Usage example:
// import CybersecurityRoadmap from './react-example';
// 
// function App() {
//   return (
//     <div className="App">
//       <header>
//         <h1>Cybersecurity Roadmap</h1>
//       </header>
//       <main>
//         <CybersecurityRoadmap />
//       </main>
//     </div>
//   );
// }
