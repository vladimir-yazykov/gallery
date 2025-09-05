"use client";

import { HarvardAPI } from "@/slices/shared/api";
import { APIObjectRecord } from "@/slices/shared/model";
import Image from "next/image";
import { useEffect, useState } from "react";

export function ImageGallery(props: {}) {
  const [data, setData] = useState<APIObjectRecord[]>([]);

  useEffect(() => {
    HarvardAPI.getObjects({ size: 3 }).then(({ records }) => {
      const data = records.filter((record) => record.images.length > 0);
      setData(data);
    });
  }, []);

  return (
    <div className="flex">
      {data.map((record) => {
        const [image] = record.images;
        const alt = image.alttext ?? record.title;
        return (
          <Image
            key={record.objectnumber}
            src={image.baseimageurl}
            alt={alt}
            width={image.width}
            height={image.height}
          />
        );
      })}
    </div>
  );
}
