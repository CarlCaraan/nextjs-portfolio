import React from "react";

function QuoteSection() {
  return (
    <section className="bg-panel py-16 lg:py-24 dark:bg-dusk" id="quote">
      {/* Start Container */}
      <div className="section-container">
        {/* Horizontal Line */}
        <div className="socket"></div>

        <blockquote
          className="text-2xl font-serif text-black text-center mt-12 
          md:text-3xl md:leading-relaxed 
          lg:leading-relaxed lg:text-5xl lg:mt-24 
          xl:px-24
          dark:text-white"
        >
          &quot;With great technology comes great innovation.&quot;
        </blockquote>
      </div>
      {/* End Container */}
    </section>
  );
}

export default QuoteSection;
