export function ProjectArt({
  kind,
  large = false,
}: {
  kind: string;
  large?: boolean;
}) {
  if (kind === 'personal-website') {
    return (
      <div
        className={`project-art art-site ${large ? 'art-large' : ''}`}
        aria-hidden="true"
      >
        <div className="site-mark">
          s<span>c.</span>
        </div>
        <span className="art-caption">sthefanoc.com · EN / PT / ES / FR</span>
      </div>
    );
  }
  const resume = kind.includes('resume');
  return (
    <div
      className={`project-art ${resume ? 'art-resume' : 'art-press'} ${large ? 'art-large' : ''}`}
      aria-hidden="true"
    >
      {resume ? (
        <div className="api-window">
          <div className="window-bar">
            <i />
            <i />
            <i />
            <span>resume.graphql</span>
          </div>
          <div className="api-content">
            <span className="code-purple">query</span>{' '}
            <span className="code-blue">GetToKnowMe</span> {'{'}
            <br />
            <span className="indent">developer {'{'}</span>
            <br />
            <span className="indent2">name</span>
            <br />
            <span className="indent2">
              experience {'{'} role, company {'}'}
            </span>
            <br />
            <span className="indent2">
              projects {'{'} name, stack {'}'}
            </span>
            <br />
            <span className="indent">{'}'}</span>
            <br />
            {'}'}
          </div>
          <div className="api-status">
            GraphQL <span>● Query ready</span>
          </div>
        </div>
      ) : (
        <div className="press-window">
          <div className="press-nav">
            <strong>
              masteradin<span>press</span>
            </strong>
            <span>Stories worth sharing.</span>
          </div>
          <div className="press-content">
            <span className="press-kicker">THE PRESS ROOM</span>
            <h3>
              A good story
              <br />
              deserves to be heard.
            </h3>
            <div className="press-line" />
            <div className="press-tiles">
              <div>
                <span />
                <i />
                <i />
              </div>
              <div>
                <span />
                <i />
                <i />
              </div>
              <div>
                <span />
                <i />
                <i />
              </div>
            </div>
          </div>
        </div>
      )}
      <span className="art-caption">
        {resume ? 'DATA, WITH A PERSONALITY' : 'A PLATFORM FOR STORIES'}
      </span>
    </div>
  );
}
