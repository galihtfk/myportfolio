import React from 'react';

export function EditorialArtwork({ project, className = '' }) {
  if (project.video) {
    return (
      <video
        src={project.video}
        poster={project.image}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={`${project.title} demo preview video`}
        className={`object-cover ${className}`}
      />
    );
  }

  return (
    <img
      src={project.image}
      alt={`${project.title} editorial mixed-media collage`}
      className={`object-cover ${className}`}
      loading="lazy"
    />
  );
}
