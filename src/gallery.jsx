function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e",
    "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f",
    "https://images.unsplash.com/photo-1515377905703-c4788e51af15",
    "https://images.unsplash.com/photo-1560066984-138dadb4c035"
  ];

  return (
    <section id="gallery" className="gallery-section">

      <div className="gallery-header">
        <p>OUR GALLERY</p>
        <h2>Beauty In Every Detail</h2>
      </div>

      <div className="gallery-grid">
        {images.map((image, index) => (
          <div className="gallery-card" key={index}>
            <img src={image} alt="Salon Work" />
          </div>
        ))}
      </div>

    </section>
  );
}

export default Gallery;