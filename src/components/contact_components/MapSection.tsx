export default function MapSection() {
  return (
    <section className="h-[500px] w-full bg-velour-black relative grayscale contrast-125">
      <iframe 
        title="Velour Studio Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.617543503251!2d-73.985428!3d40.748441!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a145!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus" 
        className="w-full h-full border-0"
        loading="lazy"
      />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-velour-black via-transparent to-velour-black/40" />
    </section>
  );
}
