import {useState} from "react";
import ThemeSwitcher from "./ThemeSwitcher.tsx";

interface ProfileCardProps {
    name: string,
    title?: string,
    bio?: string,
    avatarUrl?: string,
    location?: string,
    links?: {type: 'github' | 'linkedin' | 'twitter' | 'website', href: string}[],
    badges?: string[],
    stats?: {label: string, value: string | number}[],
    compact?: boolean
}

const SOCIAL_ICONS = {
    github:  '🐙',
    twitter: '🐦',
    linkedin:'🔗',
    website: '🌐'
};

function Initials({name}: {name: string}) {
    const parts = (name || '')
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map(p => p[0]?.toUpperCase() || '')
        .join('');

    return <span aria-hidden={true}>{parts || '🙂'}</span>
}

export default function ProfileCard(
    {
        name = 'UnKnown',
        title,
        bio,
        avatarUrl,
        location,
        links = [],
        badges = [],
        stats = [],
        compact = false,
    }: ProfileCardProps,
) {
    const [imgError, setImgError] = useState(false);
    const [darkTheme, setDarkTheme] = useState(false);

    return (
      <article
          className={`card ${compact ? 'card-compact' : ''}`.trim()}
          role={'region'}
          aria-label={`Profile card for ${name}`}
      >
          <div className='card-header'>
              <div className='avatar' aria-hidden={true}>
                  {(!avatarUrl || imgError) ? (
                    <div className='avatar-fallback' title={name}><Initials name={name}/></div>
                  ) : (
                    <img
                        src={avatarUrl}
                        alt=''
                        onError={() => {
                            setImgError(true)
                        }}
                        loading='lazy'
                        decoding='async'
                    />
                  )}
              </div>
              <div className='identity'>
                  <h2 className='name'>{name}</h2>
                  {title && <p className='title'>{title}</p>}
                  {location && <p className='locatoin'>📍 {location}</p>}
              </div>
          </div>

          {bio && (
              <p className='bio' title='bio'>{bio}</p>
          )}

          {badges?.length > 0 && (
              <ul className='badges' aria-label='Skills'>
                  {badges?.map(
                      (badge, index) => <li className='badge' key={index}>{badge}</li>
                  )}
              </ul>
          )}

          {stats?.length > 0 && (
              <ul className='stats' aria-label='Stats'>
                  {stats?.map(
                      (stat, index) => (
                          <li className='stat' key={index}>
                              <span className='stat-value'>{stat.value}</span>
                              <span className='stat-label'>{stat.label}</span>
                          </li>
                      )
                  )}
              </ul>
          )}

          <div className='actions'>
              <ThemeSwitcher darkTheme={darkTheme} setDarkTheme={setDarkTheme}/>

              {
                  links?.map(
                      (link, index) => (
                          <a
                              key={index}
                              className='btn btn-ghost'
                              href={link.href}
                              target='_blank'
                              rel='noopener noreferrer'
                              aria-label={`Open ${link.type}`}
                              title={link.href}
                          >
                              {SOCIAL_ICONS[link.type] || '🔗'}
                          </a>
                      )
                  )
              }
          </div>
      </article>
    );
}
