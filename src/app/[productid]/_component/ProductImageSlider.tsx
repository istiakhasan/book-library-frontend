/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import "./ImageSliderWithZoom.css";
import "react-image-gallery/styles/css/image-gallery.css";
import ReactImageGallery from "react-image-gallery";

const ImageSliderWithZoom = ({images}:any) => {

  return (
    <div className="image-viewer-container">
        <ReactImageGallery showNav={false} items={images} />
    </div>
  );
};

export default ImageSliderWithZoom;
