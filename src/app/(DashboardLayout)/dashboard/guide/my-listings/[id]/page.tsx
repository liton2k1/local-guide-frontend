/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm, FieldValues } from "react-hook-form";
import { toast } from "sonner";

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

import {
  useGetSingleTourQuery,
  useUpdateTourMutation,
} from "@/redux/features/listing/listingApi";
import Image from "next/image";
import { X } from "lucide-react";

const UpdateListing = () => {
  const router = useRouter();
  const { id }: any = useParams();

  const { data, isLoading: loadingTour } = useGetSingleTourQuery(id);
  const [updateTour, { isLoading }] = useUpdateTourMutation();

  const [images, setImages] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [newImagePreviews, setNewImagePreviews] = useState<string[]>([]);

  const form = useForm<FieldValues>({
    defaultValues: {
      title: "",
      description: "",
      itinerary: "",
      fee: "",
      duration: "",
      meetingPoint: "",
      maxGroupSize: "",
      city: "",
      language: "",
      category: "",
      isActive: true,
    },
  });

  // Prefill form when data arrives
  useEffect(() => {
    if (data?.data) {
      form.reset({
        title: data.data.title,
        description: data.data.description,
        itinerary: data.data.itinerary,
        fee: data.data.fee,
        duration: data.data.duration,
        meetingPoint: data.data.meetingPoint,
        maxGroupSize: data.data.maxGroupSize,
        city: data.data.city,
        language: data.data.language,
        category: data.data.category,
        isActive: data.data.isActive,
      });

      // Set existing images if available
      if (data.data.images && Array.isArray(data.data.images)) {
        setExistingImages(data.data.images);
      }
    }
  }, [data, form]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setImages(filesArray);

      // Create preview URLs for new images
      const previews = filesArray.map((file) => URL.createObjectURL(file));
      setNewImagePreviews(previews);
    }
  };

  const removeExistingImage = (index: number) => {
    setExistingImages(existingImages.filter((_, i) => i !== index));
  };

  const removeNewImage = (index: number) => {
    // Revoke the URL to free up memory
    URL.revokeObjectURL(newImagePreviews[index]);

    setImages(images.filter((_, i) => i !== index));
    setNewImagePreviews(newImagePreviews.filter((_, i) => i !== index));
  };

  // Cleanup preview URLs on unmount
  useEffect(() => {
    return () => {
      newImagePreviews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [newImagePreviews]);

  const onSubmit = async (values: FieldValues) => {
    try {
      const formData = new FormData();

      Object.keys(values).forEach((key) => {
        if (key === "isActive") {
          formData.append(key, values[key] ? "true" : "false");
        } else {
          formData.append(key, values[key]);
        }
      });

      // Append existing images that weren't removed
      if (existingImages.length > 0) {
        formData.append("existingImages", JSON.stringify(existingImages));
      }

      // Append new images
      images.forEach((file) => {
        formData.append("files", file);
      });

      const res = await updateTour({ id, data: formData }).unwrap();

      if (res?.success) {
        toast.success("Tour updated successfully!");
        router.push("/dashboard/guide/my-listings");
      }
    } catch (err: any) {
      console.error(err);
      toast.error(err?.data?.message || "Update failed");
    }
  };

  if (loadingTour) return <p className="text-center">Loading tour...</p>;

  return (
    <div className="my-10">
      <h3 className="text-2xl font-bold text-center mb-6">Update Listing</h3>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="grid grid-cols-1 gap-5 border p-5 rounded-md"
        >
          {/* SAME FIELDS AS CREATE FORM */}
          <div className="grid lg:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Tour title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <FormControl>
                    <Input placeholder="Category" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="itinerary"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Itinerary</FormLabel>
                  <FormControl>
                    <Input placeholder="Itinerary" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="fee"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Fee</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Fee" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="duration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Duration</FormLabel>
                  <FormControl>
                    <Input placeholder="Duration" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="meetingPoint"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Meeting Point</FormLabel>
                  <FormControl>
                    <Input placeholder="Meeting Point" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="maxGroupSize"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Max Group Size</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      placeholder="Max group size"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>City</FormLabel>
                  <FormControl>
                    <Input placeholder="City" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-5">
            <FormField
              control={form.control}
              name="language"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Language</FormLabel>
                  <FormControl>
                    <Input placeholder="Language" {...field} />
                  </FormControl>
                </FormItem>
              )}
            />

            <FormItem>
              <FormLabel>Images</FormLabel>
              <FormControl>
                <Input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </FormControl>
            </FormItem>
          </div>

          {/* Display existing images */}
          {existingImages.length > 0 && (
            <div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                {existingImages.map((image, index) => (
                  <div key={index} className="relative group">
                    <Image
                      src={image}
                      alt={`Tour image ${index + 1}`}
                      width={200}
                      height={200}
                      className="w-full h-32 object-cover rounded-md"
                    />
                    <button
                      type="button"
                      onClick={() => removeExistingImage(index)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Display new image previews */}
          {newImagePreviews.length > 0 && (
            <div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
                {newImagePreviews.map((preview, index) => (
                  <div key={index} className="relative group">
                    <Image
                      src={preview}
                      alt={`New image ${index + 1}`}
                      width={200}
                      height={200}
                      className="w-full h-32 object-cover rounded-md"
                    />
                    <button
                      type="button"
                      onClick={() => removeNewImage(index)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea placeholder="Description" {...field} />
                </FormControl>
              </FormItem>
            )}
          />

          <Button disabled={isLoading} type="submit" className="w-full">
            {isLoading ? "Updating..." : "Update Listing"}
          </Button>
        </form>
      </Form>
    </div>
  );
};

export default UpdateListing;
