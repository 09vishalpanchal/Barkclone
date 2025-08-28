import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Plus, Pencil, Trash2, Globe, MapPin, Building2, Users, Settings, Home } from "lucide-react";
import type { Country, City, Locality, ServiceCategory, Professional } from "@shared/schema";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState("locations");
  const { toast } = useToast();

  // Location Management Component
  const LocationManagement = () => {
    const [selectedCountry, setSelectedCountry] = useState<string>("");
    const [selectedCity, setSelectedCity] = useState<string>("");
    const [showAddCountry, setShowAddCountry] = useState(false);
    const [showAddCity, setShowAddCity] = useState(false);
    const [showAddLocality, setShowAddLocality] = useState(false);

    const { data: countries = [] } = useQuery<Country[]>({
      queryKey: ["/api/admin/countries"],
    });

    const { data: cities = [] } = useQuery<City[]>({
      queryKey: ["/api/admin/cities", selectedCountry],
      enabled: !!selectedCountry,
    });

    const { data: localities = [] } = useQuery<Locality[]>({
      queryKey: ["/api/admin/localities", selectedCity],
      enabled: !!selectedCity,
    });

    const addCountryMutation = useMutation({
      mutationFn: async (data: { name: string; code: string }) => {
        return await apiRequest("POST", "/api/admin/countries", data);
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["/api/admin/countries"] });
        setShowAddCountry(false);
        toast({ title: "Country added successfully" });
      },
    });

    const addCityMutation = useMutation({
      mutationFn: async (data: { name: string; countryId: string }) => {
        return await apiRequest("POST", "/api/admin/cities", data);
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["/api/admin/cities", selectedCountry] });
        setShowAddCity(false);
        toast({ title: "City added successfully" });
      },
    });

    const addLocalityMutation = useMutation({
      mutationFn: async (data: { name: string; cityId: string }) => {
        return await apiRequest("POST", "/api/admin/localities", data);
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["/api/admin/localities", selectedCity] });
        setShowAddLocality(false);
        toast({ title: "Locality added successfully" });
      },
    });

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Location Management</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Countries */}
          <Card data-testid="card-countries">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Globe className="h-4 w-4" />
                Countries
              </CardTitle>
              <Button
                size="sm"
                onClick={() => setShowAddCountry(true)}
                data-testid="button-add-country"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              {showAddCountry && (
                <div className="space-y-2 mb-4 p-3 bg-gray-50 rounded-lg">
                  <Input
                    placeholder="Country name"
                    id="country-name"
                    data-testid="input-country-name"
                  />
                  <Input
                    placeholder="Country code (US, UK, IN)"
                    id="country-code"
                    data-testid="input-country-code"
                  />
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={() => {
                        const name = (document.getElementById("country-name") as HTMLInputElement)?.value;
                        const code = (document.getElementById("country-code") as HTMLInputElement)?.value;
                        if (name && code) {
                          addCountryMutation.mutate({ name, code });
                        }
                      }}
                      disabled={addCountryMutation.isPending}
                      data-testid="button-save-country"
                    >
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setShowAddCountry(false)}
                      data-testid="button-cancel-country"
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              )}
              <div className="space-y-2">
                {countries.map((country) => (
                  <div
                    key={country.id}
                    className={`p-2 rounded cursor-pointer border ${
                      selectedCountry === country.id ? "bg-blue-50 border-blue-200" : "hover:bg-gray-50"
                    }`}
                    onClick={() => {
                      setSelectedCountry(country.id);
                      setSelectedCity("");
                    }}
                    data-testid={`country-item-${country.id}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{country.name}</span>
                      <Badge variant="secondary">{country.code}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Cities */}
          <Card data-testid="card-cities">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Building2 className="h-4 w-4" />
                Cities
              </CardTitle>
              <Button
                size="sm"
                onClick={() => setShowAddCity(true)}
                disabled={!selectedCountry}
                data-testid="button-add-city"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              {!selectedCountry ? (
                <p className="text-sm text-gray-500">Select a country to view cities</p>
              ) : (
                <>
                  {showAddCity && (
                    <div className="space-y-2 mb-4 p-3 bg-gray-50 rounded-lg">
                      <Input
                        placeholder="City name"
                        id="city-name"
                        data-testid="input-city-name"
                      />
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => {
                            const name = (document.getElementById("city-name") as HTMLInputElement)?.value;
                            if (name && selectedCountry) {
                              addCityMutation.mutate({ name, countryId: selectedCountry });
                            }
                          }}
                          disabled={addCityMutation.isPending}
                          data-testid="button-save-city"
                        >
                          Save
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setShowAddCity(false)}
                          data-testid="button-cancel-city"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}
                  <div className="space-y-2">
                    {cities.map((city) => (
                      <div
                        key={city.id}
                        className={`p-2 rounded cursor-pointer border ${
                          selectedCity === city.id ? "bg-blue-50 border-blue-200" : "hover:bg-gray-50"
                        }`}
                        onClick={() => setSelectedCity(city.id)}
                        data-testid={`city-item-${city.id}`}
                      >
                        <span className="font-medium">{city.name}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Localities */}
          <Card data-testid="card-localities">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Localities
              </CardTitle>
              <Button
                size="sm"
                onClick={() => setShowAddLocality(true)}
                disabled={!selectedCity}
                data-testid="button-add-locality"
              >
                <Plus className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              {!selectedCity ? (
                <p className="text-sm text-gray-500">Select a city to view localities</p>
              ) : (
                <>
                  {showAddLocality && (
                    <div className="space-y-2 mb-4 p-3 bg-gray-50 rounded-lg">
                      <Input
                        placeholder="Locality name"
                        id="locality-name"
                        data-testid="input-locality-name"
                      />
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          onClick={() => {
                            const name = (document.getElementById("locality-name") as HTMLInputElement)?.value;
                            if (name && selectedCity) {
                              addLocalityMutation.mutate({ name, cityId: selectedCity });
                            }
                          }}
                          disabled={addLocalityMutation.isPending}
                          data-testid="button-save-locality"
                        >
                          Save
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setShowAddLocality(false)}
                          data-testid="button-cancel-locality"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  )}
                  <div className="space-y-2">
                    {localities.map((locality) => (
                      <div
                        key={locality.id}
                        className="p-2 rounded border hover:bg-gray-50"
                        data-testid={`locality-item-${locality.id}`}
                      >
                        <span className="font-medium">{locality.name}</span>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  };

  // Category Management Component
  const CategoryManagement = () => {
    const [selectedParent, setSelectedParent] = useState<string>("");
    const [showAddCategory, setShowAddCategory] = useState(false);

    const { data: categories = [] } = useQuery<ServiceCategory[]>({
      queryKey: ["/api/admin/categories"],
    });

    const addCategoryMutation = useMutation({
      mutationFn: async (data: { name: string; description?: string; parentId?: string; icon?: string; slug: string }) => {
        return await apiRequest("POST", "/api/admin/categories", data);
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["/api/admin/categories"] });
        setShowAddCategory(false);
        toast({ title: "Category added successfully" });
      },
    });

    const mainCategories = categories.filter(cat => !cat.parentId);
    const getSubCategories = (parentId: string) => categories.filter(cat => cat.parentId === parentId);

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Category Management</h2>
          <Button onClick={() => setShowAddCategory(true)} data-testid="button-add-category">
            <Plus className="h-4 w-4 mr-2" />
            Add Category
          </Button>
        </div>

        {showAddCategory && (
          <Card data-testid="card-add-category">
            <CardHeader>
              <CardTitle>Add New Category</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category-name">Category Name</Label>
                  <Input id="category-name" placeholder="Web Design" data-testid="input-category-name" />
                </div>
                <div>
                  <Label htmlFor="category-slug">Slug</Label>
                  <Input id="category-slug" placeholder="web-design" data-testid="input-category-slug" />
                </div>
              </div>
              <div>
                <Label htmlFor="category-description">Description</Label>
                <Textarea id="category-description" placeholder="Professional web design services..." data-testid="textarea-category-description" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category-parent">Parent Category (Optional)</Label>
                  <Select value={selectedParent} onValueChange={setSelectedParent}>
                    <SelectTrigger data-testid="select-parent-category">
                      <SelectValue placeholder="Select parent category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">None (Main Category)</SelectItem>
                      {mainCategories.map((cat) => (
                        <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="category-icon">Icon (Optional)</Label>
                  <Input id="category-icon" placeholder="💻" data-testid="input-category-icon" />
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => {
                    const name = (document.getElementById("category-name") as HTMLInputElement)?.value;
                    const slug = (document.getElementById("category-slug") as HTMLInputElement)?.value;
                    const description = (document.getElementById("category-description") as HTMLTextAreaElement)?.value;
                    const icon = (document.getElementById("category-icon") as HTMLInputElement)?.value;
                    
                    if (name && slug) {
                      addCategoryMutation.mutate({
                        name,
                        slug,
                        description: description || undefined,
                        parentId: selectedParent || undefined,
                        icon: icon || undefined,
                      });
                    }
                  }}
                  disabled={addCategoryMutation.isPending}
                  data-testid="button-save-category"
                >
                  Save Category
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowAddCategory(false)}
                  data-testid="button-cancel-category"
                >
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="space-y-4">
          {mainCategories.map((category) => (
            <Card key={category.id} data-testid={`category-card-${category.id}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {category.icon && <span>{category.icon}</span>}
                  {category.name}
                  <Badge variant="outline">Level {category.level}</Badge>
                </CardTitle>
                {category.description && (
                  <p className="text-sm text-gray-600">{category.description}</p>
                )}
              </CardHeader>
              <CardContent>
                {getSubCategories(category.id).length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">Subcategories:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                      {getSubCategories(category.id).map((subcat) => (
                        <div
                          key={subcat.id}
                          className="p-2 bg-gray-50 rounded border"
                          data-testid={`subcategory-${subcat.id}`}
                        >
                          <div className="flex items-center gap-2">
                            {subcat.icon && <span className="text-xs">{subcat.icon}</span>}
                            <span className="text-sm font-medium">{subcat.name}</span>
                            <Badge variant="secondary" className="text-xs">L{subcat.level}</Badge>
                          </div>
                          {getSubCategories(subcat.id).length > 0 && (
                            <div className="mt-1 ml-4 space-y-1">
                              {getSubCategories(subcat.id).map((subsubcat) => (
                                <div key={subsubcat.id} className="text-xs text-gray-600" data-testid={`subsubcategory-${subsubcat.id}`}>
                                  • {subsubcat.name}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  };

  // Professional Management Component
  const ProfessionalManagement = () => {
    const { data: professionals = [] } = useQuery<Professional[]>({
      queryKey: ["/api/admin/professionals"],
    });

    const updateProfessionalMutation = useMutation({
      mutationFn: async ({ id, data }: { id: string; data: Partial<Professional> }) => {
        return await apiRequest("PATCH", `/api/admin/professionals/${id}`, data);
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["/api/admin/professionals"] });
        toast({ title: "Professional updated successfully" });
      },
    });

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Professional Management</h2>
        </div>

        <div className="grid gap-4">
          {professionals.map((professional) => (
            <Card key={professional.id} data-testid={`professional-card-${professional.id}`}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{professional.businessName || "Professional"}</CardTitle>
                    <p className="text-sm text-gray-600">{professional.phoneNumber}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2">
                      <Label htmlFor={`verified-${professional.id}`} className="text-sm">Verified</Label>
                      <Switch
                        id={`verified-${professional.id}`}
                        checked={professional.isVerified}
                        onCheckedChange={(checked) => {
                          updateProfessionalMutation.mutate({
                            id: professional.id,
                            data: { isVerified: checked }
                          });
                        }}
                        data-testid={`switch-verified-${professional.id}`}
                      />
                    </div>
                    <div className="flex items-center gap-2">
                      <Label htmlFor={`active-${professional.id}`} className="text-sm">Active</Label>
                      <Switch
                        id={`active-${professional.id}`}
                        checked={professional.isActive}
                        onCheckedChange={(checked) => {
                          updateProfessionalMutation.mutate({
                            id: professional.id,
                            data: { isActive: checked }
                          });
                        }}
                        data-testid={`switch-active-${professional.id}`}
                      />
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm font-medium">Experience</p>
                    <p className="text-sm text-gray-600">{professional.experience} years</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Hourly Rate</p>
                    <p className="text-sm text-gray-600">
                      ${professional.hourlyRate ? (professional.hourlyRate / 100).toFixed(2) : "Not set"}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm font-medium">Services</p>
                    <p className="text-sm text-gray-600">{professional.services?.length || 0} services</p>
                  </div>
                </div>
                {professional.bio && (
                  <div className="mt-4">
                    <p className="text-sm font-medium">Bio</p>
                    <p className="text-sm text-gray-600">{professional.bio}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Home className="h-6 w-6 text-purple-600" />
              <h1 className="text-xl font-bold">Admin Panel</h1>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="locations" className="flex items-center gap-2" data-testid="tab-locations">
              <MapPin className="h-4 w-4" />
              Locations
            </TabsTrigger>
            <TabsTrigger value="categories" className="flex items-center gap-2" data-testid="tab-categories">
              <Settings className="h-4 w-4" />
              Categories
            </TabsTrigger>
            <TabsTrigger value="professionals" className="flex items-center gap-2" data-testid="tab-professionals">
              <Users className="h-4 w-4" />
              Professionals
            </TabsTrigger>
          </TabsList>

          <TabsContent value="locations" className="mt-6">
            <LocationManagement />
          </TabsContent>

          <TabsContent value="categories" className="mt-6">
            <CategoryManagement />
          </TabsContent>

          <TabsContent value="professionals" className="mt-6">
            <ProfessionalManagement />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}