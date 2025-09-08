"use client";
import { HarvardAPI } from "@/slices/shared/api";
import { APIObjectRecord } from "@/slices/shared/model";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ObjectPage() {
  const { id } = useParams();

  const [data, setData] = useState<APIObjectRecord | null>(null);

  useEffect(() => {
    if (typeof id !== "string") {
      return;
    }
    HarvardAPI.getObjectById(id).then(setData);
  }, [id]);

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      {data && (
        <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
          <div className="flex flex-col">
            <div className="flex">
              <h2>{data.objectnumber}:</h2>
              <h1>{data.title}</h1>
            </div>
            {data.classification && <h2>{data.classification}</h2>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>Identification and Creation</div>
            <div>
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <div>Object Number</div>
                  <div>{data.objectnumber}</div>
                </div>
                {data.people && (
                  <div className="flex flex-col gap-1">
                    <div>People</div>
                    <div>{data.people?.map((item) => item.name)}</div>
                  </div>
                )}
                <div className="flex flex-col gap-1">
                  <div>Title</div>
                  <div>{data.title}</div>
                </div>
                <div className="flex flex-col gap-1">
                  <div>Date</div>
                  <div>{data.accessionyear}</div>
                </div>
                {data.culture && (
                  <div className="flex flex-col gap-1">
                    <div>Culture</div>
                    <div>{data.culture}</div>
                  </div>
                )}
              </div>
            </div>

            <div>Physical Descriptions</div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1">
                <div>Technique</div>
                <div>{data.technique}</div>
              </div>
            </div>
          </div>
        </main>
      )}
    </div>
  );
}
