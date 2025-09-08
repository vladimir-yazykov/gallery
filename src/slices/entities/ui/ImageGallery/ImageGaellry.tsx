"use client";

import { HarvardAPI } from "@/slices/shared/api";
import { APIObjectRecord } from "@/slices/shared/model";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export function ImageGallery({ count }: { count: number }) {
  const [data, setData] = useState<APIObjectRecord[]>([]);

  const loadMore = () => {
    HarvardAPI.getObjects({
      size: count,
      hasimage: 1,
      sort: "random",
      gallery: "any",
    }).then(({ records }) => {
      const data = records.filter(
        (record) => record.images.length > 0 || record.primaryimageurl
      );
      setData((prev) => {
        const existedIds = prev.map((record) => record.objectnumber);
        const uniqueData = data.filter(
          (item) => !existedIds.includes(item.objectnumber)
        );
        return prev.concat(uniqueData);
      });
    });
  };

  useEffect(() => {
    loadMore();
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-4 gap-4">
        {data.map((record) => {
          const [image] = record.images;
          const alt = image?.alttext ?? record.title;
          const width = image?.width ?? 300;
          const height = image?.height ?? 300;
          const url = image?.baseimageurl ?? record.primaryimageurl;

          return (
            <Link href={`/object/${record.objectid}`} key={record.objectnumber}>
              <Image
                src={url}
                alt={alt}
                width={width}
                height={height}
                className="w-32 aspect-square object-cover"
              />
            </Link>
          );
        })}
      </div>
      <button
        className="rounded-full border border-gray-950 bg-gray-950 px-3 py-1 font-mono text-xs/7 font-medium tracking-widest text-white uppercase dark:border-gray-700 dark:bg-gray-700"
        onClick={loadMore}
      >
        Загрузить ещё
      </button>
    </div>
  );
}
