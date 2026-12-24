import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import {
  Images,
  MailQuestion,
  Users,
  Rss,
  RefreshCw,
} from "lucide-react";
import InquiryData from "./InquiryData";
import Loader from "./Loader";

const Home = () => {
  const [counts, setCounts] = useState({
    inquiries: 0,
    gallery: 0,
    blogs: 0,
    visitors: 0,
  });
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const api = import.meta.env.VITE_API_URL;

  const fetchData = useCallback(
    async (isManual = false) => {
      if (isManual) setRefreshing(true);
      else setLoading(true);

      const [inqRes, blogRes, galleryRes, visitorRes] =
        await Promise.allSettled([
          axios.get(`${api}/inquiry/getall`),
          axios.get(`${api}/blog/getall`),
          axios.get(`${api}/gallery/getall`),
          axios.get(`${api}/visitor/get/all`),
        ]);

      setCounts({
        inquiries:
          inqRes.status === "fulfilled" &&
          Array.isArray(inqRes.value.data?.inquiries)
            ? inqRes.value.data.inquiries.length
            : 0,
        blogs:
          blogRes.status === "fulfilled" && Array.isArray(blogRes.value.data)
            ? blogRes.value.data.length
            : 0,
        gallery:
          galleryRes.status === "fulfilled" &&
          Array.isArray(galleryRes.value.data)
            ? galleryRes.value.data.length
            : 0,
        visitors:
          visitorRes.status === "fulfilled"
            ? Array.isArray(visitorRes.value.data?.data)
              ? visitorRes.value.data.data.length
              : Array.isArray(visitorRes.value.data)
              ? visitorRes.value.data.length
              : Number(visitorRes.value.data?.count) || 0
            : 0,
      });

      setLoading(false);
      setRefreshing(false);
    },
    [api]
  );

  useEffect(() => {
    fetchData(false);
  }, [fetchData]);

  const cards = [
    {
      label: "Total Inquiries",
      sub: "Customer requests",
      value: counts.inquiries,
      icon: MailQuestion,
      accent: "bg-red-500",
      iconWrap: "bg-red-50 text-red-600 border-red-100",
    },
    {
      label: "Gallery Images",
      sub: "Uploaded media",
      value: counts.gallery,
      icon: Images,
      accent: "bg-neutral-900",
      iconWrap: "bg-neutral-100 text-neutral-800 border-neutral-200",
    },
    {
      label: "Total Blogs",
      sub: "Published articles",
      value: counts.blogs,
      icon: Rss,
      accent: "bg-red-500",
      iconWrap: "bg-red-50 text-red-600 border-red-100",
    },
    {
      label: "Total Visitors",
      sub: "Recorded visits",
      value: counts.visitors,
      icon: Users,
      accent: "bg-neutral-900",
      iconWrap: "bg-neutral-100 text-neutral-800 border-neutral-200",
    },
  ];

  if (loading) {
    return (
      <div className="p-2 sm:p-4">
        <div className="bg-white rounded-xl border border-neutral-200/80 shadow-sm">
          <Loader
            fullHeight
            label="Loading dashboard..."
            sublabel="Fetching inquiries, blogs, gallery & visitor stats"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="p-2 sm:p-4 space-y-6">
      {/* Overview Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-neutral-900 tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-sm text-neutral-500 mt-0.5">
            Live summary of inquiries, media, articles, and site activity.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fetchData(true)}
          disabled={refreshing}
          className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-lg text-sm font-medium bg-white border border-neutral-200 text-neutral-700 hover:border-red-300 hover:text-red-600 shadow-sm transition-colors cursor-pointer disabled:opacity-60"
        >
          <RefreshCw
            size={15}
            className={refreshing ? "animate-spin" : ""}
          />
          <span>{refreshing ? "Refreshing..." : "Refresh Stats"}</span>
        </button>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="group relative bg-white rounded-xl border border-neutral-200/80 shadow-sm hover:shadow-md hover:border-red-200 p-5 transition-all duration-200 overflow-hidden"
            >
              {/* Subtle Top Accent Bar */}
              <span
                className={`absolute top-0 left-0 right-0 h-[3px] ${card.accent}`}
              />

              <div className="flex items-start justify-between gap-3">
                <div
                  className={`w-11 h-11 rounded-lg border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${card.iconWrap}`}
                >
                  <Icon size={21} strokeWidth={1.8} />
                </div>

                <div className="text-right min-w-0">
                  {loading ? (
                    <div className="h-9 w-12 ml-auto rounded bg-neutral-100 animate-pulse" />
                  ) : (
                    <p className="text-3xl font-bold tracking-tight text-neutral-950 leading-none tabular-nums">
                      {card.value}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <h2 className="text-sm font-semibold text-neutral-900">
                  {card.label}
                </h2>
                <p className="text-xs text-neutral-500 mt-0.5">{card.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Inquiries Table */}
      <InquiryData />
    </div>
  );
};

export default Home;
