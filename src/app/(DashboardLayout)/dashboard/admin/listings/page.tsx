/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import {
  MoreHorizontal,
  Edit,
  Trash2,
  Eye,
  CirclePlus,
  Search,
  X,
} from "lucide-react";
import Image from "next/image";
import {
  useDeleteListingMutation,
  useGetAllListingQuery,
} from "@/redux/features/listing/listingApi";
import { toast } from "sonner";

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
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    category: "",
    city: "",
    language: "",
    minFee: "",
    maxFee: "",
    page: 1,
    limit: 10,
  });

  const [deleteListing] = useDeleteListingMutation();

  const { data, isLoading, isError } = useGetAllListingQuery({
    searchTerm: searchTerm || undefined,
    category: filters.category || undefined,
    city: filters.city || undefined,
    language: filters.language || undefined,
    minFee: filters.minFee || undefined,
    maxFee: filters.maxFee || undefined,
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
  const uniqueLanguages = useMemo(
    () => Array.from(new Set(tours.map((t) => t.language))).filter((l) => l),
    [tours]
  );

  const handleSearch = (value: string) => {
    setSearchTerm(value);
    setFilters({ ...filters, page: 1 });
  };

  const clearFilters = () => {
    setSearchTerm("");
    setFilters({
      category: "",
      city: "",
      language: "",
      minFee: "",
      maxFee: "",
      page: 1,
      limit: 10,
    });
  };

  const hasActiveFilters =
    searchTerm ||
    filters.category ||
    filters.city ||
    filters.language ||
    filters.minFee ||
    filters.maxFee;

  // DELETE FUNCTION
  const handleDelete = async (id: string) => {
    try {
      await deleteListing(id).unwrap();
      toast.success("Listing deleted successfully!");
    } catch (error: any) {
      toast.error("Failed to delete listing!");
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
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

      {/* SEARCH BAR */}
      <div className="mb-5">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
          <Input
            placeholder="Search by city, language, or category..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-10 pr-10"
          />
          {searchTerm && (
            <button
              onClick={() => handleSearch("")}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* FILTERS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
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
            <SelectItem value="all">All Categories</SelectItem>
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
            <SelectItem value="all">All Cities</SelectItem>
            {uniqueCities.map((ct) => (
              <SelectItem key={ct} value={ct}>
                {ct}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Language Filter */}
        <Select
          onValueChange={(value) =>
            setFilters({
              ...filters,
              language: value === "all" ? "" : value,
              page: 1,
            })
          }
          value={filters.language || "all"}
        >
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Language" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Languages</SelectItem>
            {uniqueLanguages.map((lang) => (
              <SelectItem key={lang} value={lang}>
                {lang}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Add Listing Button */}
        <Link href="/dashboard/admin/listings/add-listing">
          <Button className="w-full">
            <CirclePlus className="w-4 h-4 mr-2" />
            Add Listing
          </Button>
        </Link>
      </div>

      {/* PRICE RANGE FILTER */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        <Input
          type="number"
          placeholder="Min Fee (Tk)"
          value={filters.minFee}
          onChange={(e) =>
            setFilters({ ...filters, minFee: e.target.value, page: 1 })
          }
        />
        <Input
          type="number"
          placeholder="Max Fee (Tk)"
          value={filters.maxFee}
          onChange={(e) =>
            setFilters({ ...filters, maxFee: e.target.value, page: 1 })
          }
        />
        {hasActiveFilters && (
          <Button variant="outline" onClick={clearFilters}>
            <X className="w-4 h-4 mr-2" />
            Clear Filters
          </Button>
        )}
      </div>

      {/* RESULTS INFO */}
      {data?.meta && (
        <div className="mb-4 text-sm text-muted-foreground">
          Showing {tours.length} of {data.meta.total} Listings
        </div>
      )}

      {/* TABLE */}
      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              {/* <TableHead>City</TableHead> */}
              <TableHead>Category</TableHead>
              <TableHead>Language</TableHead>
              <TableHead>Fee</TableHead>
              <TableHead>Duration</TableHead>
              <TableHead>Group</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tours.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-8">
                  {hasActiveFilters ? (
                    <>
                      <p className="text-muted-foreground mb-2">
                        No tours found matching your filters
                      </p>
                      <Button variant="link" onClick={clearFilters}>
                        Clear all filters
                      </Button>
                    </>
                  ) : (
                    <>
                      <p className="text-muted-foreground">No tours found</p>
                      <Link href="/dashboard/guide/my-listings/add-listing">
                        <Button variant="link" className="mt-2">
                          Create your first tour
                        </Button>
                      </Link>
                    </>
                  )}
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
                        <p>{tour.title}</p>
                        <p className="text-xs">{tour.city}</p>
                      </div>
                    </div>
                  </TableCell>
                  {/* <TableCell>{tour.city}</TableCell> */}
                  <TableCell>
                    <Badge variant="outline">{tour.category}</Badge>
                  </TableCell>
                  <TableCell>{tour.language}</TableCell>
                  <TableCell>{tour.fee} Tk</TableCell>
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
                        <Link href={`/dashboard/admin/listings/${tour._id}`}>
                          <DropdownMenuItem>
                            <Edit className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                        </Link>

                        <DropdownMenuItem
                          className="text-destructive"
                          onClick={() => handleDelete(tour._id)}
                        >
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
      {data?.meta && data.meta.totalPage > 1 && (
        <div className="flex justify-between items-center mt-4">
          <div className="text-sm text-muted-foreground">
            Page {filters.page} of {data.meta.totalPage}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              disabled={filters.page === 1}
              onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              disabled={filters.page === data.meta.totalPage}
              onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyListings;
