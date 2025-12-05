/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { MoreHorizontal, Edit, Trash2, Eye, CirclePlus } from "lucide-react";
import Image from "next/image";
import { useGetAllToursQuery } from "@/redux/features/tour/tourApi";

interface Guide {
  _id: string;
  name: string;
  email: string;
}

interface Tour {
  _id: string;
  title: string;
  description: string;
  fee: number;
  duration: string;
  city: string;
  language: string;
  category: string;
  maxGroupSize: number;
  isActive: boolean;
  images: string[];
  guide: Guide;
  createdAt: string;
}

const MyListings = () => {
  const [filters, setFilters] = useState({
    category: "",
    city: "",
    page: 1,
    limit: 10,
  });

  const { data, isLoading, isError } = useGetAllToursQuery({
    category: filters.category,
    city: filters.city,
    page: filters.page,
    limit: filters.limit,
  });

  const tours: Tour[] = data?.data || [];

  const uniqueCategories = useMemo(
    () => Array.from(new Set(tours.map((t) => t.category))).filter((c) => c),
    [tours]
  );
  const uniqueCities = useMemo(
    () => Array.from(new Set(tours.map((t) => t.city))).filter((c) => c),
    [tours]
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
          <p className="mt-4 text-muted-foreground">Loading tours...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-destructive">Failed to load tours</p>
          <Button className="mt-4" onClick={() => window.location.reload()}>
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="lg:p-5">
      {/* HEADER */}
      <div className="mb-5">
        <h1 className="text-3xl font-bold">Tour Listings</h1>
        <p className="text-muted-foreground mt-1">Manage your tour listings</p>
      </div>

      {/* FILTERS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
        {/* Category Filter */}
        <Select
          onValueChange={(value) =>
            setFilters({
              ...filters,
              category: value === "all" ? "" : value,
              page: 1,
            })
          }
          value={filters.category || "all"}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Select Category</SelectItem>
            {uniqueCategories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* City Filter */}
        <Select
          onValueChange={(value) =>
            setFilters({
              ...filters,
              city: value === "all" ? "" : value,
              page: 1,
            })
          }
          value={filters.city || "all"}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="City" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Select City</SelectItem>
            {uniqueCities.map((ct) => (
              <SelectItem key={ct} value={ct}>
                {ct}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Link href="/dashboard/guide/my-listings/add-listing">
          <Button className="w-full">
            <CirclePlus /> Add Listing
          </Button>
        </Link>
      </div>

      {/* TABLE */}
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>City</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Fee</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Max Group</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tours.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-8">
                  <p className="text-muted-foreground">No tours found</p>
                  <Link href="/dashboard/guide/tour/add-tour">
                    <Button variant="link" className="mt-2">
                      Create your first tour
                    </Button>
                  </Link>
                </TableCell>
              </TableRow>
            ) : (
              tours.map((tour) => (
                <TableRow key={tour._id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      {tour.images && tour.images.length > 0 ? (
                        <Image
                          src={tour.images[0]}
                          alt={tour.title}
                          width={48}
                          height={48}
                          className="w-12 h-12 rounded object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 rounded bg-muted flex items-center justify-center">
                          <Eye className="w-5 h-5 text-muted-foreground" />
                        </div>
                      )}
                      <div>
                        <p className="font-medium">{tour.title}</p>
                        {/* <p className="text-sm text-muted-foreground line-clamp-1">
                          {tour.description}
                        </p> */}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{tour.city}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{tour.category}</Badge>
                  </TableCell>
                  <TableCell>${tour.fee}</TableCell>
                  <TableCell>{tour.duration}</TableCell>
                  <TableCell>{tour.maxGroupSize}</TableCell>
                  <TableCell>
                    {tour.isActive ? (
                      <Badge variant="default" className="bg-green-500">
                        Active
                      </Badge>
                    ) : (
                      <Badge variant="secondary">Inactive</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <Link
                          href={`/dashboard/guide/my-listings/${tour._id}`}
                        >
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                        </Link>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-end items-center gap-4 mt-4">
        <Button
          disabled={filters.page === 1}
          onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
        >
          Previous
        </Button>

        <span className="text-sm">
          Page {filters.page} of {data?.meta?.totalPage || 1}
        </span>

        <Button
          disabled={filters.page === (data?.meta?.totalPage || 1)}
          onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export default MyListings;
