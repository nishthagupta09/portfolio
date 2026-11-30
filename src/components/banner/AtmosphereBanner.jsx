import { useAtmosphere } from '../../context/AtmosphereContext';

export default function AtmosphereBanner() {
  const { lightsOn, turnOffLights, isLofiPlaying, toggleLofi } = useAtmosphere();

  return (
    <section id="atmosphere-banner" aria-label="Studio Atmosphere">
      <div className="rounded bg-surface-container border border-outline p-gutter-md sm:px-gutter-lg flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div className="flex items-start gap-gutter-md">
          {/* Icon */}
          <div className="w-9 h-9 rounded-sm bg-surface-container-high border border-outline flex items-center justify-center shrink-0 text-primary">
            <span className="material-symbols-outlined text-title-md">
              {lightsOn ? 'wb_sunny' : 'bedtime'}
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-pink" />
              <span className="font-label text-label-sm text-accent-pink uppercase">
                STUDIO ATMOSPHERE ·{' '}
                <span id="atmosphere-mode-text" className="text-on-surface-variant">
                  {lightsOn ? 'Fully Lit Studio' : 'Dimmed Twilight Mode'}
                </span>
              </span>
            </div>
            <p className="font-headline text-body-md font-bold text-on-surface">
              {lightsOn ? "The studio is fully lit and buzzing." : "It's a cozy evening in the studio."}
            </p>
            <p className="font-body text-body-md text-on-surface-variant">
              {lightsOn
                ? 'Flip the switch to dim the lights and set the atmosphere.'
                : 'Switch on the lights to illuminate the studio workspace.'}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-md shrink-0">
          <button
            id="banner-lights-btn"
            type="button"
            role="switch"
            aria-checked={lightsOn}
            aria-label="Dim the lights"
            onClick={() => {
              if (lightsOn) {
                turnOffLights();
              }
            }}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-sm bg-surface-container-high text-primary border border-primary/60 font-label text-label-sm uppercase font-bold hover:bg-primary hover:text-on-primary transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-label-md" aria-hidden="true">
              bedtime
            </span>
            <span id="banner-lights-label">
              DIM THE LIGHTS
            </span>
          </button>

          {/* Compact Lo-Fi Music Player */}
          <div className="flex items-center gap-gutter-xs px-3 py-1.5 rounded-sm bg-surface-container-high border border-outline">
            <button
              id="banner-lofi-toggle"
              type="button"
              onClick={toggleLofi}
              aria-label={isLofiPlaying ? 'Pause Lo-Fi audio' : 'Play Lo-Fi audio'}
              className="flex items-center gap-2 text-on-surface hover:text-primary transition-colors cursor-pointer select-none"
            >
              <span className="material-symbols-outlined text-label-md text-accent-pink">
                {isLofiPlaying ? 'volume_up' : 'music_note'}
              </span>
              <span className="font-label text-label-sm uppercase tracking-wider font-bold">
                SET THE MOOD
              </span>
              <span className="font-label text-[10px] px-1.5 py-0.5 rounded-xs bg-[#1E0F38] border border-accent-pink/40 text-accent-pink">
                {isLofiPlaying ? 'PAUSE ⏸' : 'LO-FI ▶'}
              </span>
              {isLofiPlaying && (
                <span className="flex items-end gap-0.5 h-3 ml-0.5" aria-hidden="true">
                  <span className="w-0.5 bg-accent-pink animate-pulse h-full" />
                  <span className="w-0.5 bg-accent-pink animate-pulse h-2/3" />
                  <span className="w-0.5 bg-accent-pink animate-pulse h-4/5" />
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
