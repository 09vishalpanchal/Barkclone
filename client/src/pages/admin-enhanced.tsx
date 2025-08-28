import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Plus, Edit, Trash2, MapPin, Users, Building2, Globe, Settings, BarChart3, Save, X } from "lucide-react";
import type { 
  Professional, 
  ServiceCategory, 
  Country, 
  City, 
  Locality
} from "@shared/schema";

const sidebarItems = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "countries", label: "Countries", icon: Globe },
  { id: "cities", label: "Cities", icon: MapPin },
  { id: "localities", label: "Localities", icon: Building2 },
  { id: "categories", label: "Categories", icon: Settings },
  { id: "professionals", label: "Professionals", icon: Users },
];

interface EditingItem {
  id?: string;
  type: 'country' | 'city' | 'locality' | 'category';
  data: any;
}

export default function AdminEnhanced() {
  const [activeSection, setActiveSection] = useState("overview");
  const [editingItem, setEditingItem] = useState<EditingItem | null>(null);
  const [showAddDialog, setShowAddDialog] = useState(false);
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

  const { data: professionals = [] } = useQuery<Professional[]>({
    queryKey: ["/api/admin/professionals"],
  });

  // Mutations for CRUD operations
  const createCountryMutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("/api/admin/countries", {
        method: "POST",
        body: JSON.stringify(data),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/countries"] });
      toast({ title: "Success", description: "Country created successfully" });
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
      toast({ title: "Success", description: "Country updated successfully" });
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
      toast({ title: "Success", description: "Country deleted successfully" });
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
      toast({ title: "Success", description: "City created successfully" });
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
      toast({ title: "Success", description: "City updated successfully" });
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
      toast({ title: "Success", description: "City deleted successfully" });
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
      toast({ title: "Success", description: "Category created successfully" });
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
      toast({ title: "Success", description: "Category updated successfully" });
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
      toast({ title: "Success", description: "Category deleted successfully" });
    },
  });

  // Handle form submissions
  const handleSave = (type: string, data: any) => {
    if (editingItem?.id) {
      // Update existing
      switch (type) {
        case 'country':
          updateCountryMutation.mutate({ id: editingItem.id, data });
          break;
        case 'city':
          updateCityMutation.mutate({ id: editingItem.id, data });
          break;
        case 'category':
          updateCategoryMutation.mutate({ id: editingItem.id, data });
          break;
      }
    } else {
      // Create new
      switch (type) {
        case 'country':
          createCountryMutation.mutate(data);
          break;
        case 'city':
          createCityMutation.mutate(data);
          break;
        case 'category':
          createCategoryMutation.mutate(data);
          break;
      }
    }
  };

  const handleDelete = (type: string, id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    
    switch (type) {
      case 'country':
        deleteCountryMutation.mutate(id);
        break;
      case 'city':
        deleteCityMutation.mutate(id);
        break;
      case 'category':
        deleteCategoryMutation.mutate(id);
        break;
    }
  };

  // Render different sections
  const renderOverview = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Countries</CardTitle>
          <Globe className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{countries.length}</div>
          <p className="text-xs text-muted-foreground">Active markets</p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Cities</CardTitle>
          <MapPin className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{cities.length}</div>
          <p className="text-xs text-muted-foreground">Service locations</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Categories</CardTitle>
          <Settings className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{categories.length}</div>
          <p className="text-xs text-muted-foreground">Service types</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Professionals</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{professionals.length}</div>
          <p className="text-xs text-muted-foreground">Service providers</p>
        </CardContent>
      </Card>
    </div>
  );

  const renderCountries = () => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Countries Management</CardTitle>
        <Button 
          onClick={() => setShowAddDialog(true)}
          data-testid="add-country-button"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Country
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Code</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {countries.map((country) => (
              <TableRow key={country.id}>
                <TableCell>{country.name}</TableCell>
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
                      onClick={() => setEditingItem({ 
                        id: country.id, 
                        type: 'country', 
                        data: country 
                      })}
                      data-testid={`edit-country-${country.code}`}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="destructive"
                      onClick={() => handleDelete('country', country.id)}
                      data-testid={`delete-country-${country.code}`}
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
  );

  const renderCities = () => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Cities Management</CardTitle>
        <Button 
          onClick={() => setShowAddDialog(true)}
          data-testid="add-city-button"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add City
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Country</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cities.map((city) => {
              const country = countries.find(c => c.id === city.countryId);
              return (
                <TableRow key={city.id}>
                  <TableCell>{city.name}</TableCell>
                  <TableCell>{country?.name || 'Unknown'}</TableCell>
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
                        onClick={() => setEditingItem({ 
                          id: city.id, 
                          type: 'city', 
                          data: city 
                        })}
                        data-testid={`edit-city-${city.slug}`}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="destructive"
                        onClick={() => handleDelete('city', city.id)}
                        data-testid={`delete-city-${city.slug}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );

  const renderCategories = () => (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Service Categories Management</CardTitle>
        <Button 
          onClick={() => setShowAddDialog(true)}
          data-testid="add-category-button"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Category
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Slug</TableHead>
              <TableHead>Level</TableHead>
              <TableHead>Sort Order</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {categories.map((category) => (
              <TableRow key={category.id}>
                <TableCell>{category.name}</TableCell>
                <TableCell>
                  <Badge variant="outline">{category.slug}</Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">Level {category.level}</Badge>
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
                      onClick={() => setEditingItem({ 
                        id: category.id, 
                        type: 'category', 
                        data: category 
                      })}
                      data-testid={`edit-category-${category.slug}`}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="destructive"
                      onClick={() => handleDelete('category', category.id)}
                      data-testid={`delete-category-${category.slug}`}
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
  );

  const renderContent = () => {
    switch (activeSection) {
      case "overview":
        return renderOverview();
      case "countries":
        return renderCountries();
      case "cities":
        return renderCities();
      case "categories":
        return renderCategories();
      default:
        return renderOverview();
    }
  };

  return (
    <div className="flex h-screen bg-gray-50" data-testid="admin-panel">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg border-r">
        <div className="p-6 border-b">
          <h1 className="text-xl font-bold text-gray-900">Admin Panel</h1>
          <p className="text-sm text-gray-500 mt-1">Manage your platform</p>
        </div>
        
        <nav className="mt-6 px-3">
          {sidebarItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center px-3 py-3 text-left rounded-lg mb-1 transition-colors ${
                  activeSection === item.id
                    ? "bg-purple-100 text-purple-700 border-l-4 border-purple-700"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
                data-testid={`nav-${item.id}`}
              >
                <Icon className="w-5 h-5 mr-3" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {renderContent()}
        </div>
      </div>

      {/* Add Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New {activeSection.slice(0, -1)}</DialogTitle>
          </DialogHeader>
          <AddItemForm 
            type={activeSection} 
            onSave={(data) => handleSave(activeSection.slice(0, -1), data)}
            onCancel={() => setShowAddDialog(false)}
            countries={countries}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={!!editingItem} onOpenChange={() => setEditingItem(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit {editingItem?.type}</DialogTitle>
          </DialogHeader>
          {editingItem && (
            <EditItemForm 
              item={editingItem}
              onSave={(data) => handleSave(editingItem.type, data)}
              onCancel={() => setEditingItem(null)}
              countries={countries}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Add Item Form Component
function AddItemForm({ 
  type, 
  onSave, 
  onCancel, 
  countries 
}: { 
  type: string; 
  onSave: (data: any) => void; 
  onCancel: () => void;
  countries: Country[];
}) {
  const [formData, setFormData] = useState<any>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const renderForm = () => {
    switch (type) {
      case 'countries':
        return (
          <>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Country Name</Label>
                <Input
                  id="name"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="United States"
                  data-testid="input-country-name"
                />
              </div>
              <div>
                <Label htmlFor="code">Country Code</Label>
                <Input
                  id="code"
                  value={formData.code || ''}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value.toLowerCase() })}
                  placeholder="us"
                  data-testid="input-country-code"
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
            </div>
          </>
        );
      case 'cities':
        return (
          <>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">City Name</Label>
                <Input
                  id="name"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="New York"
                  data-testid="input-city-name"
                />
              </div>
              <div>
                <Label htmlFor="slug">Slug</Label>
                <Input
                  id="slug"
                  value={formData.slug || ''}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                  placeholder="new-york"
                  data-testid="input-city-slug"
                />
              </div>
              <div>
                <Label htmlFor="countryId">Country</Label>
                <Select 
                  value={formData.countryId || ''} 
                  onValueChange={(value) => setFormData({ ...formData, countryId: value })}
                >
                  <SelectTrigger data-testid="select-country">
                    <SelectValue placeholder="Select a country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country.id} value={country.id}>
                        {country.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  id="isActive"
                  checked={formData.isActive ?? true}
                  onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                />
                <Label htmlFor="isActive">Active</Label>
              </div>
            </div>
          </>
        );
      case 'categories':
        return (
          <>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Category Name</Label>
                <Input
                  id="name"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Accounting"
                  data-testid="input-category-name"
                />
              </div>
              <div>
                <Label htmlFor="slug">Slug</Label>
                <Input
                  id="slug"
                  value={formData.slug || ''}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
                  placeholder="accounting"
                  data-testid="input-category-slug"
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description || ''}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Professional accounting services"
                  data-testid="input-category-description"
                />
              </div>
              <div>
                <Label htmlFor="level">Level</Label>
                <Input
                  id="level"
                  type="number"
                  value={formData.level || 0}
                  onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) })}
                  placeholder="0"
                  data-testid="input-category-level"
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
                  data-testid="input-category-sort-order"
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
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {renderForm()}
      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          <X className="w-4 h-4 mr-2" />
          Cancel
        </Button>
        <Button type="submit" data-testid="save-button">
          <Save className="w-4 h-4 mr-2" />
          Save
        </Button>
      </div>
    </form>
  );
}

// Edit Item Form Component
function EditItemForm({ 
  item, 
  onSave, 
  onCancel, 
  countries 
}: { 
  item: EditingItem;
  onSave: (data: any) => void; 
  onCancel: () => void;
  countries: Country[];
}) {
  const [formData, setFormData] = useState(item.data);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <AddItemForm 
        type={`${item.type}s`}
        onSave={onSave}
        onCancel={onCancel}
        countries={countries}
      />
    </form>
  );
}