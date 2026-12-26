import React, { Fragment } from "react";

function AboutHeading({ children }) {
  return (
    <Fragment>
      <h3 className="uppercase text-2xl col-span-1 justify-self-start pr-4 font-serif lg:w-60 lg:text-5xl md:text-3xl">
        {children}
      </h3>
      {/* Horizontal Rule */}
      <div className="socket col-start-2 col-span-10"></div>
    </Fragment>
  );
}

export default AboutHeading;
