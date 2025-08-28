import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Plus, Edit, Trash2, MapPin, Settings, ArrowLeft, ChevronRight } from "lucide-react";
import type { 
  ServiceCategory, 
  Country, 
  City, 
  Locality
} from "@shared/schema";

type ViewState = 
  | { type: 'menu' }
  | { type: 'countries' }
  | { type: 'cities'; countryId: string; countryName: string }
  | { type: 'localities'; cityId: string; cityName: string }
  | { type: 'parent-categories' }
  | { type: 'child-categories'; parentId: string; parentName: string };

export default function AdminSimple() {
  const [viewState, setViewState] = useState<ViewState>({ type: 'menu' });
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch data
  const { data: countries = [] } = useQuery<Country[]>({
    queryKey: ["/api/admin/countries"],
  });

  const { data: cities = [] } = useQuery<City[]>({
    queryKey: ["/api/admin/cities"],
  });

  const { data: localities = [] } = useQuery<Locality[]>({
    queryKey: ["/api/admin/localities"],
  });

  const { data: categories = [] } = useQuery<ServiceCategory[]>({
    queryKey: ["/api/categories"],
  });

  // Mutations
  const createCountryMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("/api/admin/countries", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/countries"] });
      toast({ title: "Country added successfully" });
      setShowAddDialog(false);
    },
  });

  const updateCountryMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      return await apiRequest(`/api/admin/countries/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/countries"] });
      toast({ title: "Country updated successfully" });
      setEditingItem(null);
    },
  });

  const deleteCountryMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest(`/api/admin/countries/${id}`, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/countries"] });
      toast({ title: "Country deleted successfully" });
    },
  });

  const createCityMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("/api/admin/cities", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/cities"] });
      toast({ title: "City added successfully" });
      setShowAddDialog(false);
    },
  });

  const updateCityMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      return await apiRequest(`/api/admin/cities/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/cities"] });
      toast({ title: "City updated successfully" });
      setEditingItem(null);
    },
  });

  const deleteCityMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest(`/api/admin/cities/${id}`, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/cities"] });
      toast({ title: "City deleted successfully" });
    },
  });

  const createLocalityMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("/api/admin/localities", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/localities"] });
      toast({ title: "Locality added successfully" });
      setShowAddDialog(false);
    },
  });

  const createCategoryMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("/api/admin/categories", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: "Category added successfully" });
      setShowAddDialog(false);
    },
  });

  const updateCategoryMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      return await apiRequest(`/api/admin/categories/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: "Category updated successfully" });
      setEditingItem(null);
    },
  });

  const deleteCategoryMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest(`/api/admin/categories/${id}`, {
        method: "DELETE",
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/categories"] });
      toast({ title: "Category deleted successfully" });
    },
  });

  // Handle operations
  const handleSave = (data: any) => {
    if (editingItem) {
      // Update existing
      switch (viewState.type) {
        case 'countries':
          updateCountryMutation.mutate({ id: editingItem.id, data });
          break;
        case 'cities':
          updateCityMutation.mutate({ id: editingItem.id, data });
          break;
        case 'parent-categories':
        case 'child-categories':
          updateCategoryMutation.mutate({ id: editingItem.id, data });
          break;
      }
    } else {
      // Create new
      switch (viewState.type) {
        case 'countries':
          createCountryMutation.mutate(data);
          break;
        case 'cities':
          createCityMutation.mutate({ ...data, countryId: viewState.countryId });
          break;
        case 'localities':
          createLocalityMutation.mutate({ ...data, cityId: viewState.cityId });
          break;
        case 'parent-categories':
          createCategoryMutation.mutate({ ...data, parentId: null, level: 0 });
          break;
        case 'child-categories':
          createCategoryMutation.mutate({ ...data, parentId: viewState.parentId, level: 1 });
          break;
      }
    }
  };

  const handleDelete = (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    
    switch (viewState.type) {
      case 'countries':
        deleteCountryMutation.mutate(id);
        break;
      case 'cities':
        deleteCityMutation.mutate(id);
        break;
      case 'parent-categories':
      case 'child-categories':
        deleteCategoryMutation.mutate(id);
        break;
    }
  };

  // Render different views
  const renderMainMenu = () => (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Admin Panel</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setViewState({ type: 'countries' })}>
          <CardHeader>
            <CardTitle className="flex items-center">
              <MapPin className="w-6 h-6 mr-3 text-blue-600" />
              Locations
              <ChevronRight className="w-5 h-5 ml-auto" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Manage countries, cities, and localities</p>
            <div className="mt-4 text-sm text-gray-500">
              {countries.length} countries • {cities.length} cities • {localities.length} localities
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setViewState({ type: 'parent-categories' })}>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Settings className="w-6 h-6 mr-3 text-purple-600" />
              Categories
              <ChevronRight className="w-5 h-5 ml-auto" />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Manage service categories and subcategories</p>
            <div className="mt-4 text-sm text-gray-500">
              {categories.filter(c => c.level === 0).length} parent categories • {categories.filter(c => c.level === 1).length} child categories
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const renderCountries = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={() => setViewState({ type: 'menu' })}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-2xl font-bold">Countries</h1>
        </div>
        <Button onClick={() => setShowAddDialog(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add New Country
        </Button>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Country Name</TableHead>
                <TableHead>Code</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {countries.map((country) => (
                <TableRow key={country.id}>
                  <TableCell className="font-medium">{country.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{country.code.toUpperCase()}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={country.isActive ? "default" : "secondary"}>
                      {country.isActive ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => setViewState({ type: 'cities', countryId: country.id, countryName: country.name })}
                      >
                        Manage Cities
                      </Button>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => setEditingItem(country)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="ghost"
                        onClick={() => handleDelete(country.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );

  const renderCities = () => {
    const countryId = viewState.type === 'cities' ? viewState.countryId : '';
    const countryName = viewState.type === 'cities' ? viewState.countryName : '';
    const countryCities = cities.filter(city => city.countryId === countryId);

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={() => setViewState({ type: 'countries' })}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Countries
            </Button>
            <h1 className="text-2xl font-bold">Cities in {countryName}</h1>
          </div>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add New City
          </Button>
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>City Name</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {countryCities.map((city) => (
                  <TableRow key={city.id}>
                    <TableCell className="font-medium">{city.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{city.slug}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={city.isActive ? "default" : "secondary"}>
                        {city.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setViewState({ type: 'localities', cityId: city.id, cityName: city.name })}
                        >
                          Manage Localities
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => setEditingItem(city)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleDelete(city.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderLocalities = () => {
    const cityId = viewState.type === 'localities' ? viewState.cityId : '';
    const cityName = viewState.type === 'localities' ? viewState.cityName : '';
    const cityLocalities = localities.filter(locality => locality.cityId === cityId);

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={() => {
              const city = cities.find(c => c.id === cityId);
              if (city) {
                const country = countries.find(co => co.id === city.countryId);
                setViewState({ type: 'cities', countryId: city.countryId, countryName: country?.name || '' });
              }
            }}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Cities
            </Button>
            <h1 className="text-2xl font-bold">Localities in {cityName}</h1>
          </div>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add New Locality
          </Button>
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Locality Name</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cityLocalities.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-gray-500 py-8">
                      No localities found. Add the first locality for this city.
                    </TableCell>
                  </TableRow>
                ) : (
                  cityLocalities.map((locality) => (
                    <TableRow key={locality.id}>
                      <TableCell className="font-medium">{locality.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{locality.slug}</Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant={locality.isActive ? "default" : "secondary"}>
                          {locality.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => setEditingItem(locality)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => handleDelete(locality.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderParentCategories = () => {
    const parentCategories = categories.filter(c => c.level === 0);

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={() => setViewState({ type: 'menu' })}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <h1 className="text-2xl font-bold">Parent Categories</h1>
          </div>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add New Parent Category
          </Button>
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Category Name</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Sort Order</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {parentCategories.map((category) => (
                  <TableRow key={category.id}>
                    <TableCell className="font-medium">{category.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{category.slug}</Badge>
                    </TableCell>
                    <TableCell>{category.sortOrder}</TableCell>
                    <TableCell>
                      <Badge variant={category.isActive ? "default" : "secondary"}>
                        {category.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => setViewState({ type: 'child-categories', parentId: category.id, parentName: category.name })}
                        >
                          Manage Children
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => setEditingItem(category)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => handleDelete(category.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderChildCategories = () => {
    const parentId = viewState.type === 'child-categories' ? viewState.parentId : '';
    const parentName = viewState.type === 'child-categories' ? viewState.parentName : '';
    const childCategories = categories.filter(c => c.parentId === parentId && c.level === 1);

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={() => setViewState({ type: 'parent-categories' })}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Parent Categories
            </Button>
            <h1 className="text-2xl font-bold">Child Categories of {parentName}</h1>
          </div>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add New Child Category
          </Button>
        </div>

        <Card>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Category Name</TableHead>
                  <TableHead>Slug</TableHead>
                  <TableHead>Sort Order</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {childCategories.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-gray-500 py-8">
                      No child categories found. Add the first child category for {parentName}.
                    </TableCell>
                  </TableRow>
                ) : (
                  childCategories.map((category) => (
                    <TableRow key={category.id}>
                      <TableCell className="font-medium">{category.name}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{category.slug}</Badge>
                      </TableCell>
                      <TableCell>{category.sortOrder}</TableCell>
                      <TableCell>
                        <Badge variant={category.isActive ? "default" : "secondary"}>
                          {category.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => setEditingItem(category)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="ghost"
                            onClick={() => handleDelete(category.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  };

  const renderContent = () => {
    switch (viewState.type) {
      case 'menu':
        return renderMainMenu();
      case 'countries':
        return renderCountries();
      case 'cities':
        return renderCities();
      case 'localities':
        return renderLocalities();
      case 'parent-categories':
        return renderParentCategories();
      case 'child-categories':
        return renderChildCategories();
      default:
        return renderMainMenu();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {renderContent()}

      {/* Add/Edit Dialog */}
      <Dialog open={showAddDialog || !!editingItem} onOpenChange={() => {
        setShowAddDialog(false);
        setEditingItem(null);
      }}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? 'Edit' : 'Add New'} {
                viewState.type === 'countries' ? 'Country' :
                viewState.type === 'cities' ? 'City' :
                viewState.type === 'localities' ? 'Locality' :
                viewState.type === 'parent-categories' ? 'Parent Category' :
                viewState.type === 'child-categories' ? 'Child Category' : 'Item'
              }
            </DialogTitle>
          </DialogHeader>
          <ItemForm 
            viewState={viewState}
            editingItem={editingItem}
            onSave={handleSave}
            onCancel={() => {
              setShowAddDialog(false);
              setEditingItem(null);
            }}
            countries={countries}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Form Component
function ItemForm({ 
  viewState, 
  editingItem, 
  onSave, 
  onCancel, 
  countries 
}: { 
  viewState: ViewState;
  editingItem: any;
  onSave: (data: any) => void; 
  onCancel: () => void;
  countries: Country[];
}) {
  const [formData, setFormData] = useState(editingItem || {});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const renderFormFields = () => {
    switch (viewState.type) {
      case 'countries':
        return (
          <>
            <div>
              <Label htmlFor="name">Country Name</Label>
              <Input
                id="name"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="United States"
                required
              />
            </div>
            <div>
              <Label htmlFor="code">Country Code</Label>
              <Input
                id="code"
                value={formData.code || ''}
                onChange={(e) => setFormData({ ...formData, code: e.target.value.toLowerCase() })}
                placeholder="us"
                required
              />
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="isActive"
                checked={formData.isActive ?? true}
                onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
              />
              <Label htmlFor="isActive">Active</Label>
            </div>
          </>
        );
      case 'cities':
        return (
          <>
            <div>
              <Label htmlFor="name">City Name</Label>
              <Input
                id="name"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="New York"
                required
              />
            </div>
            <div>
              <Label htmlFor="slug">URL Slug</Label>
              <Input
                id="slug"
                value={formData.slug || ''}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                placeholder="new-york"
                required
              />
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="isActive"
                checked={formData.isActive ?? true}
                onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
              />
              <Label htmlFor="isActive">Active</Label>
            </div>
          </>
        );
      case 'localities':
        return (
          <>
            <div>
              <Label htmlFor="name">Locality Name</Label>
              <Input
                id="name"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Manhattan"
                required
              />
            </div>
            <div>
              <Label htmlFor="slug">URL Slug</Label>
              <Input
                id="slug"
                value={formData.slug || ''}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                placeholder="manhattan"
                required
              />
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="isActive"
                checked={formData.isActive ?? true}
                onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
              />
              <Label htmlFor="isActive">Active</Label>
            </div>
          </>
        );
      case 'parent-categories':
      case 'child-categories':
        return (
          <>
            <div>
              <Label htmlFor="name">Category Name</Label>
              <Input
                id="name"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Accounting"
                required
              />
            </div>
            <div>
              <Label htmlFor="slug">URL Slug</Label>
              <Input
                id="slug"
                value={formData.slug || ''}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                placeholder="accounting"
                required
              />
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Professional accounting services"
              />
            </div>
            <div>
              <Label htmlFor="sortOrder">Sort Order</Label>
              <Input
                id="sortOrder"
                type="number"
                value={formData.sortOrder || 1}
                onChange={(e) => setFormData({ ...formData, sortOrder: parseInt(e.target.value) })}
                placeholder="1"
              />
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="isActive"
                checked={formData.isActive ?? true}
                onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
              />
              <Label htmlFor="isActive">Active</Label>
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {renderFormFields()}
      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">
          {editingItem ? 'Update' : 'Save'}
        </Button>
      </div>
    </form>
  );
}