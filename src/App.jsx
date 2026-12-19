import {useState} from 'react';
import './App.css';

function App() {
  const [username, setUsername] = useState('');
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [repositories, setRepositories] = useState([]);
  const [topics, setTopics] = useState({});
  const [projectTypes, setProjectTypes] = useState({});
  const [topRepositories, setTopRepositories] = useState([]);
  const [repoSearch, setRepoSearch] = useState('');
  const [repoSort, setRepoSort] = useState('stars');
  const [compareUsername, setCompareUsername] = useState('');
  const [compareProfile, setCompareProfile] = useState(null);
  const [compareRepositories, setCompareRepositories] = useState([]);
  const [compareTotalStars, setCompareTotalStars] = useState(0);
  const [totalStars, setTotalStars] = useState(0);
  const [compareLoading, setCompareLoading] = useState(false);
  const [compareError, setCompareError] = useState('');
  const [insights, setInsights] = useState({
  strongestLanguage: '',
  activityLevel: '',
  githubJourney: ''
});
  const [languages, setLanguages] = useState({});
  const [activity, setActivity] = useState({
  recentlyActive: 0,
  moderatelyActive: 0,
  inactive: 0
});

const [visibility, setVisibility] = useState({
  public: 0,
  private: 0
});



  const totalLanguages = Object.values(languages).reduce(
    (sum, value) => sum + value,
    0
  );

  const filteredRepositories = repositories
  .filter((repo) =>
    repo.name.toLowerCase().includes(repoSearch.toLowerCase())
  )
  .sort((a, b) => {
    if (repoSort === 'stars') {
      return b.stargazers_count - a.stargazers_count;
    }

    return new Date(b.updated_at) - new Date(a.updated_at);
  });

  const accountAge = profile
  ? Math.floor(
      (new Date() - new Date(profile.created_at)) /
      (1000 * 60 * 60 * 24 * 365.25)
    )
  : 0;

  const handleSearch = async () => {
    if (!username.trim() || loading) return;
    setLoading(true);
    setError('');
    setProfile(null);

    try {
      const response = await fetch(
        `https://api.github.com/users/${username}`
      );

      if (!response.ok) {
        throw new Error('Developer not found.');
      }

      const data = await response.json();
      setProfile(data);

      const repoResponse = await fetch(
        `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`
      );

      if (!repoResponse.ok) {
        throw new Error('Unable to fetch repositories.');
      }

      const repoData = await repoResponse.json();
      setRepositories(repoData);

      const topicCounts = repoData.reduce((acc, repo) => {
  if (repo.topics) {
    repo.topics.forEach((topic) => {
      acc[topic] = (acc[topic] || 0) + 1;
    });
  }

  return acc;
}, {});

setTopics(topicCounts);

const typeCounts = repoData.reduce((acc, repo) => {
  const details = [
    repo.name,
    repo.description,
    ...(repo.topics || [])
  ].join(' ').toLowerCase();

  let type = 'Other Projects';

  if (/api|backend|server|express|database/.test(details)) {
    type = 'APIs & Backend';
  } else if (/android|ios|mobile|flutter|react-native/.test(details)) {
    type = 'Mobile Applications';
  } else if (/library|package|sdk|framework/.test(details)) {
    type = 'Libraries & Packages';
  } else if (/cli|tool|automation|developer-tool/.test(details)) {
    type = 'Developer Tools';
  } else if (/web|website|frontend|react|nextjs|astro/.test(details)) {
    type = 'Web Applications';
  }

  acc[type] = (acc[type] || 0) + 1;

  return acc;
}, {});

setProjectTypes(typeCounts);

      const topRepos = [...repoData]
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 3);

    setTopRepositories(topRepos);

      const languageCounts = repoData.reduce((acc, repo) => {
        if (repo.language) {
          acc[repo.language] = (acc[repo.language] || 0) + 1;
        }
  return acc;
}, {});


setLanguages(languageCounts);

const strongestLanguage = Object.entries(languageCounts)
  .sort((a, b) => b[1] - a[1])[0]?.[0] || 'Not available';

const now = new Date();

const activityCounts = repoData.reduce((acc, repo) => {
  const updatedDate = new Date(repo.updated_at);

  const daysSinceUpdate = Math.floor(
    (now - updatedDate) / (1000 * 60 * 60 * 24)
    );

    if (daysSinceUpdate <= 30) {
      acc.recentlyActive++;
    } else if (daysSinceUpdate <= 90) {
      acc.moderatelyActive++;
    } else {
      acc.inactive++;
    }

    return acc;
  }, {
    recentlyActive: 0,
    moderatelyActive: 0,
    inactive: 0
  });

setActivity(activityCounts);

const accountAgeFromData = Math.floor(
  (new Date() - new Date(data.created_at)) /
  (1000 * 60 * 60 * 24 * 365.25)
);

const githubJourney =
  accountAgeFromData === 0
    ? 'Started the GitHub journey less than a year ago.'
    : `Has been on GitHub for ${accountAgeFromData} ${accountAgeFromData === 1 ? 'year' : 'years'}.`;

const totalActivityRepos =
  activityCounts.recentlyActive +
  activityCounts.moderatelyActive +
  activityCounts.inactive;

const activityLevel =
  totalActivityRepos === 0
    ? 'No repository update data available.'
    : activityCounts.recentlyActive / totalActivityRepos >= 0.5
      ? 'Frequent recent repository updates.'
      : activityCounts.recentlyActive / totalActivityRepos >= 0.2
        ? 'Some recent repository updates.'
        : 'Fewer recent repository updates.';

  setInsights({
  strongestLanguage,
  activityLevel,
  githubJourney
});


const visibilityCounts = repoData.reduce((acc, repo) => {
  if (repo.private) {
    acc.private++;
  } else {
    acc.public++;
  }

  return acc;
}, {
  public: 0,
  private: 0
});

setVisibility(visibilityCounts);

    } catch (err) {
      setError(err.message);

    } finally {
      setLoading(false);
    }
};

const handleCompare = async () => {
  if (!compareUsername.trim() || compareLoading) return;

  setCompareLoading(true);
  setCompareError('');
  setCompareProfile(null);

  try {
    const response = await fetch(
      `https://api.github.com/users/${compareUsername}`
    );

    if (!response.ok) {
      throw new Error('Developer not found.');
    }

    const data = await response.json();
    setCompareProfile(data);

    const repoResponse = await fetch(
      `https://api.github.com/users/${compareUsername}/repos?per_page=100&sort=updated`
    );

    if (!repoResponse.ok) {
      throw new Error('Unable to fetch developer repositories.');
    }

    const repoData = await repoResponse.json();
    setCompareRepositories(repoData);

    const totalStars = repoData.reduce(
  (sum, repo) => sum + repo.stargazers_count,
  0
);

setCompareTotalStars(totalStars);

  } catch (err) {
    setCompareError(err.message);
  } finally {
    setCompareLoading(false);
  }
};

  return (
    <main className="app">
      <header className="header">
        <h1>Developer DNA</h1>
        <p>Discover your developer identity.</p>
      </header>

      <section className="search-section">
        <h2>Explore a developer</h2>
        <p>
          Enter a public GitHub username to generate
          a visual developer profile.
        </p>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter GitHub username..."
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                handleSearch();
              }
            }}
          />
          <button
            onClick={handleSearch}
            disabled={loading || !username.trim()}
          >
            {loading ? 'Searching...' : 'Generate DNA'}
            </button>
        </div>
      </section>


      <section className="compare-section">
  <h2>Developer Comparison</h2>
  <p>Compare your GitHub profile with another developer.</p>

  <div className="search-box">
    <input
      type="text"
      placeholder="Enter another GitHub username..."
      value={compareUsername}
      onChange={(event) => setCompareUsername(event.target.value)}
      onKeyDown={(event) => {
        if (event.key === 'Enter') {
          handleCompare();
        }
      }}
    />

    <button
      onClick={handleCompare}
      disabled={compareLoading || !compareUsername.trim()}
    >
      {compareLoading ? 'Comparing...' : 'Compare'}
    </button>
  </div>

  {compareError && <p className='error-message'>{compareError}</p>}
</section>

      {loading && <p className='searching'>Searching GitHub...</p>}

      {error && <p className='error-message'>{error}</p>}

      {profile && (
        <section className="profile-card">

          <div className="profile-header">
            <img className='avatar' src={profile.avatar_url} alt={profile.login} />

            <div>
              <h2>{profile.name || profile.login}</h2>
              <p>@{profile.login}</p>
            </div>
          </div>

          <div className="profile-bio">
            <p>{profile.bio || 'No bio available.'}</p>
          </div>

          <div className="profile-stats">
            <div className="stat">
              <h3>{profile.public_repos}</h3>
              <p>Repositories</p>
            </div>



            <div className="stat">
              <h3>{profile.followers}</h3>
              <p>Followers</p>
            </div>

            <div className="stat">
              <h3>{profile.following}</h3>
              <p>Following</p>
            </div>
          </div>


          <div className="experience-section">
              <h3>GitHub Journey</h3>

              <div className="experience-card">
                <h4>{accountAge}</h4>
                <p>Years on GitHub</p>
              </div>

              <p className="joined-date">
                Joined GitHub on{' '}
                {new Date(profile.created_at).toLocaleDateString('en-GB', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
              </p>
          </div>


          <div className="languages-section">
            <h3>Programming Languages</h3>

            {Object.keys(languages).length > 0 ? (
              Object.entries(languages)
              .sort((a, b) => b[1] - a[1])
              .map(([language, count]) => {

                const percentage = (count / totalLanguages) * 100;

            

              return (
                <div className="language-item" key={language}>
                  <span>{language}</span>
                  <strong>{count} repositories</strong>

                  <div className="language-bar">
                    <div
                      className="language-bar-fill"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })
        ) : (
          <p>No programming language data available.</p>
        )}
      </div>

    <section className="topics-section">
          <h2>Repository Topics</h2>

          <div className="topics-list">
            {Object.entries(topics)
              .sort((a, b) => b[1] - a[1])
              .map(([topic, count]) => (
                <div className="topic-item" key={topic}>
                  <span>{topic}</span>
                  <strong>{count}</strong>
                </div>
              ))}
          </div>

          {Object.keys(topics).length === 0 && (
            <p>No repository topics available.</p>
          )}
    </section>

    <section className="project-types-section">
      <h2>Project Types</h2>

      <div className="project-types-list">
        {Object.entries(projectTypes)
          .sort((a, b) => b[1] - a[1])
          .map(([type, count]) => (
            <div className="project-type-item" key={type}>
              <span>{type}</span>
              <strong>{count}</strong>
            </div>
          ))}
      </div>

      {Object.keys(projectTypes).length === 0 && (
        <p>No project types available.</p>
      )}
</section>

<p className="dna-note">
  Project types are estimated from repository names, descriptions,
  and topics. Categories may not always reflect the full purpose
  of a project.
</p>

<section className="dna-section">
  <h2>Your Developer DNA</h2>
  <p className="dna-description">
    A snapshot of your public GitHub projects, technologies, and activity patterns.
  </p>

  <div className="dna-grid">
    <div className="dna-card">
      <span>Most Common Language</span>
      <h3>
        {Object.entries(languages)
          .sort((a, b) => b[1] - a[1])[0]?.[0] || 'Not available'}
      </h3>
    </div>

    <div className="dna-card">
      <span>Top Repository Topic</span>
      <h3>
        {Object.entries(topics)
          .sort((a, b) => b[1] - a[1])[0]?.[0] || 'Not available'}
      </h3>
    </div>

    <div className="dna-card">
      <span>Primary Project Type</span>
      <h3>
        {Object.entries(projectTypes)
          .sort((a, b) => b[1] - a[1])[0]?.[0] || 'Not available'}
      </h3>
    </div>

    <div className="dna-card">
      <span>Recently Updated Repositories</span>
      <h3>{activity.recentlyActive}</h3>
    </div>
  </div>

  <p className="dna-note">
  This profile summarizes public GitHub data from up to 100
  recently updated repositories. It describes your public
  development footprint, not your professional ability or
  overall developer skill.
</p>
</section>

      {profile && compareProfile && (
  <section className="comparison-results">
    <h2>Comparison Results</h2>

    <div className="comparison-grid">
      <div className="comparison-card">
        <img src={profile.avatar_url} alt={profile.login} />
        <h3>{profile.name || profile.login}</h3>
        <p>@{profile.login}</p>

        <h4>{profile.public_repos}</h4>
        <span>Public Repositories</span>

        <h4>{profile.followers}</h4>
        <span>Followers</span>
        <h4>{profile.following}</h4>
        <span>Following</span>
        <h4>{totalStars}</h4>
        <span>Total Stars</span>
      </div>

      <div className="comparison-card">
        <img src={compareProfile.avatar_url} alt={compareProfile.login} />
        <h3>{compareProfile.name || compareProfile.login}</h3>
        <p>@{compareProfile.login}</p>

        <h4>{compareProfile.public_repos}</h4>
        <span>Public Repositories</span>

        <h4>{compareProfile.followers}</h4>
        <span>Followers</span>
        <h4>{compareProfile.following}</h4>
        <span>Following</span>
        <h4>{compareTotalStars}</h4>
        <span>Total Stars</span>
        
      </div>
    </div>
  </section>
)}


      <div className="top-repositories-section">
        <h3>Top Repositories</h3>

        {topRepositories.map((repo) => (
          <div className="top-repository-card" key={repo.id}>
            <h4>{repo.name}</h4>
            <p>{repo.description || 'No description available.'}</p>

            <div className="repository-stats">
              <span>⭐ {repo.stargazers_count} Stars</span>
              <span>⑂ {repo.forks_count} Forks</span>
            </div>

            <a href={repo.html_url} target="_blank" rel="noreferrer">
              View Repository ↗
            </a>
          </div>
        ))}
      </div>

      <div className="repository-explorer">
  <h3>Repository Explorer</h3>

  <input
    type="text"
    placeholder="Search repositories..."
    value={repoSearch}
    onChange={(event) => setRepoSearch(event.target.value)}
  />

  <select
    value={repoSort}
    onChange={(event) => setRepoSort(event.target.value)}
  >
    <option value="stars">Most Stars</option>
    <option value="updated">Recently Updated</option>
  </select>

  <div className="explorer-list">
    {filteredRepositories.length > 0 ? (
      filteredRepositories.map((repo) => (
        <div className="explorer-card" key={repo.id}>
          <h4>{repo.name}</h4>

          <p>{repo.description || 'No description available.'}</p>

          <div className="repository-stats">
            <span>⭐ {repo.stargazers_count} Stars</span>
            <span>⑂ {repo.forks_count} Forks</span>
          </div>

          <a href={repo.html_url} target="_blank" rel="noreferrer">
            View Repository ↗
          </a>
        </div>
      ))
    ) : (
      <p>No matching repositories found.</p>
    )}
  </div>
</div>

      <div className="insights-section">
        <h3>Developer Profile Insights</h3>

        <div className="insight-card">
          <h4>Most Common Language</h4>
          <p>{insights.strongestLanguage}</p>
        </div>

        <div className="insight-card">
          <h4>Repository Activity</h4>
          <p>{insights.activityLevel}</p>
        </div>

        <div className="insight-card">
          <h4>GitHub Journey</h4>
          <p>{insights.githubJourney}</p>
        </div>
      </div>

        <div className="activity-section">
            <h3>Repository Activity</h3>

        <div className="activity-grid">
          <div className="activity-item">
            <h4>{activity.recentlyActive}</h4>
            <p>Recently Active</p>
            <span>Last 30 days</span>
          </div>

          <div className="activity-item">
            <h4>{activity.moderatelyActive}</h4>
            <p>Moderately Active</p>
            <span>31–90 days</span>
          </div>

          <div className="activity-item">
            <h4>{activity.inactive}</h4>
            <p>Inactive</p>
            <span>Over 90 days</span>
          </div>
        </div>
    </div>

    <div className="visibility-section">
      <h3>Repository Visibility</h3>

      <div className="visibility-grid">
        <div className="visibility-item">
          <h4>{visibility.public}</h4>
          <p>Public Repositories</p>
        </div>

        <div className="visibility-item">
          <h4>{visibility.private}</h4>
          <p>Private Repositories</p>
        </div>
      </div>

      <p className="visibility-note">
        Private repository counts may be unavailable for public GitHub searches.
      </p>
    </div>

          <div className="profile-footer">
            <a href={profile.html_url} target="_blank" rel="noreferrer">
              View GitHub Profile ↗
            </a>
          </div>

          

        </section>
      )}
          
      
      <footer>
        Powered by Codyza
      </footer>
    </main>
  );
}

export default App;
