/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState, useEffect, useRef } from "react";
import {
  useGetMeQuery,
  useUpdateUserMutation,
} from "@/redux/features/user/userApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useForm, FieldValues } from "react-hook-form";
import Image from "next/image";
import { toast } from "sonner";
import {
  MapPin,
  Phone,
  Languages,
  Briefcase,
  FileText,
  Mail,
  Shield,
  Banknote,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Profile = () => {
  const { data: profileData, isLoading } = useGetMeQuery(undefined);
  const [updateUser, { isLoading: updating }] = useUpdateUserMutation();
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState<string>("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const form = useForm<FieldValues>({
    defaultValues: {
      name: "",
      phone: "",
      address: "",
      bio: "",
      expertise: "",
      languages: "",
      dailyRate: "",
    },
  });

  // Prefill form when profile data is loaded
  useEffect(() => {
    if (profileData?.data) {
      form.reset({
        name: profileData.data.name || "",
        phone: profileData.data.phone || "",
        address: profileData.data.address || "",
        bio: profileData.data.bio || "",
        expertise: profileData.data.expertise || "",
        languages: profileData.data.languages || "",
        dailyRate: profileData.data.dailyRate || "",
      });
      setPreviewImage(profileData.data.profilePic || "");
    }
  }, [profileData, form]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setSelectedImage(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const onSubmit = async (values: FieldValues) => {
    try {
      const formData = new FormData();
      Object.keys(values).forEach((key) => {
        // Skip isActive field for non-admin users
        if (key === "isActive" && user.role !== "ADMIN") {
          return;
        }
        formData.append(key, values[key]);
      });
      if (selectedImage) {
        formData.append("file", selectedImage);
      }
      await updateUser({ id: profileData.data._id, data: formData }).unwrap();
      toast.success("Profile updated successfully!");
      setIsDialogOpen(false);
      setSelectedImage(null);
    } catch (err: any) {
      console.error(err);
      toast.error(err?.data?.message || "Update failed");
    }
  };

  if (isLoading)
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
        </div>
      </div>
    );

  const user = profileData.data;

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Profile Header Card */}
      <Card className="shadow-none">
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div
              className="relative w-32 h-32 rounded-full overflow-hidden bg-muted cursor-pointer hover:opacity-90 transition-opacity"
              onClick={handleImageClick}
            >
              {previewImage ? (
                <Image
                  src={previewImage}
                  alt="Profile"
                  fill
                  className="object-cover"
                />
              ) : (
                <div className="flex items-center justify-center w-full h-full text-4xl font-bold text-muted-foreground bg-linear-to-br from-primary/20 to-primary/5">
                  {user.name?.charAt(0)}
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                ref={fileInputRef}
                className="hidden"
              />
            </div>

            <div className="flex-1 text-center md:text-left">
              <h1 className="text-3xl font-bold">{user.name}</h1>
              <div className="flex items-center justify-center md:justify-start gap-2 text-muted-foreground mt-2">
                <Mail className="h-4 w-4" />
                <p>{user.email}</p>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-4 mt-3">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium px-2 py-1 bg-primary/10 text-primary rounded-full">
                    {user.role}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-sm font-medium px-2 py-1 rounded-full ${
                      user.isActive === "ACTIVE"
                        ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                        : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                    }`}
                  >
                    {user.isActive}
                  </span>
                </div>
              </div>
            </div>

            {/* Edit Profile Button */}
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg">Edit Profile</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-xl">
                <DialogHeader>
                  <DialogTitle>Edit Profile</DialogTitle>
                </DialogHeader>

                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="grid grid-cols-1 gap-3"
                  >
                    <div className="grid lg:grid-cols-2 gap-3">
                      <FormField
                        control={form.control}
                        name="name"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone</FormLabel>
                            <FormControl>
                              <Input placeholder="Phone" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid lg:grid-cols-2 gap-3">
                      <FormField
                        control={form.control}
                        name="address"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Address</FormLabel>
                            <FormControl>
                              <Input placeholder="Address" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="expertise"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Expertise</FormLabel>
                            <FormControl>
                              <Input placeholder="Expertise" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid lg:grid-cols-2 gap-3">
                      <FormField
                        control={form.control}
                        name="languages"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Languages</FormLabel>
                            <FormControl>
                              <Input placeholder="Languages" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="dailyRate"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Daily Rate</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="Daily Rate"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="bio"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Bio</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Bio" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button
                      type="submit"
                      className="mt-4 w-full"
                      disabled={updating}
                    >
                      {updating ? "Updating..." : "Update Profile"}
                    </Button>
                  </form>
                </Form>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* Profile Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Contact Information Card */}
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Phone className="h-5 w-5 text-primary" />
              Contact
            </CardTitle>
            <CardDescription>Contact information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Phone</p>
              <p className="text-base">{user.phone || "Not provided"}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Email</p>
              <p className="text-base break-all">{user.email}</p>
            </div>
          </CardContent>
        </Card>

        {/* Location Card */}
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Location
            </CardTitle>
            <CardDescription>Current address</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-base">{user.address || "Not provided"}</p>
          </CardContent>
        </Card>

        {/* Languages Card */}
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Languages className="h-5 w-5 text-primary" />
              Languages
            </CardTitle>
            <CardDescription>Spoken languages</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-base">{user.languages || "Not provided"}</p>
          </CardContent>
        </Card>

        {/* Expertise Card */}
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-primary" />
              Expertise
            </CardTitle>
            <CardDescription>Areas of expertise</CardDescription>
          </CardHeader>

          <CardContent>
            {user.expertise ? (
              <div className="flex flex-wrap gap-2">
                {user.expertise ? (
                  <div className="flex flex-wrap gap-2">
                    {user.expertise
                      .split(",")
                      .map((pref: string, index: number) => (
                        <Badge
                          key={index}
                          variant="secondary"
                          className="text-sm"
                        >
                          {pref.trim()}
                        </Badge>
                      ))}
                  </div>
                ) : (
                  <p className="text-base text-muted-foreground">
                    Not provided
                  </p>
                )}
              </div>
            ) : (
              <p className="text-base">Not provided</p>
            )}
          </CardContent>
        </Card>

        {/* Daily Rate Card */}
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Banknote className="h-5 w-5 text-primary" />
              Daily Rate
            </CardTitle>
            <CardDescription>Service pricing</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {user.dailyRate ? `${user.dailyRate} Tk` : "Not set"}
            </p>
            {user.dailyRate && (
              <p className="text-sm text-muted-foreground mt-1">Per day</p>
            )}
          </CardContent>
        </Card>

        {/* Bio Card - Spans full width on larger screens */}
        <Card className="md:col-span-2 lg:col-span-1 shadow-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Bio
            </CardTitle>
            <CardDescription>About me</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-base leading-relaxed">
              {user.bio || "No bio provided yet."}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Profile;
