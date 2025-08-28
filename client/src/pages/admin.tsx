import { useState, useMemo } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { 
  Plus, 
  Edit, 
  Trash2, 
  Search, 
  Filter, 
  Globe, 
  MapPin, 
  Building2, 
  Users, 
  Settings, 
  BarChart3,
  Home,
  ChevronDown,
  Eye,
  AlertCircle
} from "lucide-react";
import type { Country, City, Locality, ServiceCategory, Professional } from "@shared/schema";

const sidebarItems = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "countries", label: "Countries", icon: Globe },
  { id: "cities", label: "Cities", icon: MapPin },
  { id: "localities", label: "Localities", icon: Building2 },
  { id: "categories", label: "Categories", icon: Settings },
  { id: "professionals", label: "Professionals", icon: Users },
];

export default function AdminPanel() {
  const [activeSection, setActiveSection] = useState("overview");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive">("all");
  const { toast } = useToast();

  return (
    <div className="flex h-screen bg-gray-50" data-testid="admin-panel">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg border-r" data-testid="admin-sidebar">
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
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-white shadow-sm border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 capitalize" data-testid="section-title">
                {activeSection}
              </h2>
              <p className="text-gray-500 mt-1">
                {getSectionDescription(activeSection)}
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                onClick={() => handleSeedData()}
                variant="outline"
                data-testid="button-seed-data"
              >
                <Plus className="w-4 h-4 mr-2" />
                Seed Data
              </Button>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-6">
          {activeSection === "overview" && <OverviewSection />}
          {activeSection === "countries" && (
            <DataSection
              type="countries"
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              sortField={sortField}
              setSortField={setSortField}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
              filterStatus={filterStatus}
              setFilterStatus={setFilterStatus}
            />
          )}
          {activeSection === "cities" && (
            <DataSection
              type="cities"
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              sortField={sortField}
              setSortField={setSortField}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
              filterStatus={filterStatus}
              setFilterStatus={setFilterStatus}
            />
          )}
          {activeSection === "localities" && (
            <DataSection
              type="localities"
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              sortField={sortField}
              setSortField={setSortField}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
              filterStatus={filterStatus}
              setFilterStatus={setFilterStatus}
            />
          )}
          {activeSection === "categories" && (
            <DataSection
              type="categories"
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              sortField={sortField}
              setSortField={setSortField}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
              filterStatus={filterStatus}
              setFilterStatus={setFilterStatus}
            />
          )}
          {activeSection === "professionals" && (
            <DataSection
              type="professionals"
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              sortField={sortField}
              setSortField={setSortField}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
              filterStatus={filterStatus}
              setFilterStatus={setFilterStatus}
            />
          )}
        </div>
      </div>
    </div>
  );

  function handleSeedData() {
    const mutation = useMutation({
      mutationFn: async () => {
        return await apiRequest("POST", "/api/reseed", {});
      },
      onSuccess: () => {
        queryClient.invalidateQueries();
        toast({
          title: "Success",
          description: "Data seeded successfully",
        });
      },
      onError: () => {
        toast({
          title: "Error",
          description: "Failed to seed data",
          variant: "destructive",
        });
      },
    });
    mutation.mutate();
  }
}

function getSectionDescription(section: string) {
  switch (section) {
    case "overview":
      return "Platform statistics and quick actions";
    case "countries":
      return "Manage countries and regions";
    case "cities":
      return "Manage cities within countries";
    case "localities":
      return "Manage localities within cities";
    case "categories":
      return "Manage service categories and subcategories";
    case "professionals":
      return "Manage professional accounts and verification";
    default:
      return "";
  }
}

function OverviewSection() {
  const { data: countries = [] } = useQuery<Country[]>({
    queryKey: ["/api/admin/countries"],
  });

  const { data: categories = [] } = useQuery<ServiceCategory[]>({
    queryKey: ["/api/categories"],
  });

  const { data: professionals = [] } = useQuery<Professional[]>({
    queryKey: ["/api/admin/professionals"],
  });

  const stats = [
    {
      title: "Countries",
      value: countries.length,
      icon: Globe,
      color: "bg-blue-500",
    },
    {
      title: "Categories",
      value: categories.length,
      icon: Settings,
      color: "bg-green-500",
    },
    {
      title: "Professionals",
      value: professionals.length,
      icon: Users,
      color: "bg-purple-500",
    },
    {
      title: "Active Users",
      value: professionals.filter(p => p.isActive).length,
      icon: Eye,
      color: "bg-orange-500",
    },
  ];

  return (
    <div data-testid="overview-section">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} data-testid={`stat-card-${stat.title.toLowerCase()}`}>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className={`${stat.color} p-3 rounded-full`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card data-testid="recent-activity-card">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest changes to your platform</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div>
                  <p className="text-sm font-medium">System initialized</p>
                  <p className="text-xs text-gray-500">Database and categories seeded</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card data-testid="quick-actions-card">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common administrative tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start" variant="outline" data-testid="button-manage-categories">
              <Settings className="w-4 h-4 mr-2" />
              Manage Categories
            </Button>
            <Button className="w-full justify-start" variant="outline" data-testid="button-add-professional">
              <Users className="w-4 h-4 mr-2" />
              Add Professional
            </Button>
            <Button className="w-full justify-start" variant="outline" data-testid="button-system-settings">
              <AlertCircle className="w-4 h-4 mr-2" />
              System Settings
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

interface DataSectionProps {
  type: "countries" | "cities" | "localities" | "categories" | "professionals";
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  sortField: string;
  setSortField: (field: string) => void;
  sortOrder: "asc" | "desc";
  setSortOrder: (order: "asc" | "desc") => void;
  filterStatus: "all" | "active" | "inactive";
  setFilterStatus: (status: "all" | "active" | "inactive") => void;
}

function DataSection({
  type,
  searchTerm,
  setSearchTerm,
  sortField,
  setSortField,
  sortOrder,
  setSortOrder,
  filterStatus,
  setFilterStatus,
}: DataSectionProps) {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  // Query data based on type
  const queryKey = getQueryKey(type);
  const { data: rawData = [], isLoading } = useQuery({
    queryKey: [queryKey],
  });

  // Filter and sort data
  const filteredAndSortedData = useMemo(() => {
    let filtered = rawData;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter((item: any) =>
        item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.code?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.businessName?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Status filter
    if (filterStatus !== "all" && "isActive" in (filtered[0] || {})) {
      const isActive = filterStatus === "active";
      filtered = filtered.filter((item: any) => item.isActive === isActive);
    }

    // Sort
    filtered.sort((a: any, b: any) => {
      const aValue = a[sortField] || "";
      const bValue = b[sortField] || "";
      const comparison = aValue.toString().localeCompare(bValue.toString());
      return sortOrder === "asc" ? comparison : -comparison;
    });

    return filtered;
  }, [rawData, searchTerm, filterStatus, sortField, sortOrder]);

  return (
    <div data-testid={`${type}-section`}>
      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder={`Search ${type}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid={`search-${type}`}
            />
          </div>
        </div>

        <Select value={sortField} onValueChange={setSortField}>
          <SelectTrigger className="w-40" data-testid={`sort-field-${type}`}>
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">Name</SelectItem>
            <SelectItem value="createdAt">Created</SelectItem>
            {type === "countries" && <SelectItem value="code">Code</SelectItem>}
            {type === "professionals" && <SelectItem value="businessName">Business</SelectItem>}
          </SelectContent>
        </Select>

        <Button
          variant="outline"
          onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
          data-testid={`sort-order-${type}`}
        >
          {sortOrder === "asc" ? "↑" : "↓"}
        </Button>

        <Select value={filterStatus} onValueChange={(value: any) => setFilterStatus(value)}>
          <SelectTrigger className="w-32" data-testid={`filter-status-${type}`}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid={`add-${type}-button`}>
              <Plus className="w-4 h-4 mr-2" />
              Add {type.slice(0, -1)}
            </Button>
          </DialogTrigger>
          <DialogContent data-testid={`add-${type}-dialog`}>
            <DialogHeader>
              <DialogTitle>Add New {type.slice(0, -1)}</DialogTitle>
              <DialogDescription>
                Create a new {type.slice(0, -1)} for your platform.
              </DialogDescription>
            </DialogHeader>
            <AddForm type={type} onClose={() => setIsAddDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {/* Data Table */}
      <Card data-testid={`${type}-table-card`}>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                {getTableHeaders(type).map((header) => (
                  <TableHead key={header} data-testid={`header-${header.toLowerCase()}`}>
                    {header}
                  </TableHead>
                ))}
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={getTableHeaders(type).length + 1} className="text-center py-8">
                    Loading...
                  </TableCell>
                </TableRow>
              ) : filteredAndSortedData.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={getTableHeaders(type).length + 1} className="text-center py-8">
                    No {type} found
                  </TableCell>
                </TableRow>
              ) : (
                filteredAndSortedData.map((item: any) => (
                  <TableRow key={item.id} data-testid={`${type}-row-${item.id}`}>
                    {renderTableRow(type, item)}
                    <TableCell>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" data-testid={`edit-${item.id}`}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" data-testid={`delete-${item.id}`}>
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
}

function getQueryKey(type: string) {
  switch (type) {
    case "countries":
      return "/api/admin/countries";
    case "cities":
      return "/api/admin/cities";
    case "localities":
      return "/api/admin/localities";
    case "categories":
      return "/api/categories";
    case "professionals":
      return "/api/admin/professionals";
    default:
      return "";
  }
}

function getTableHeaders(type: string) {
  switch (type) {
    case "countries":
      return ["Name", "Code", "Status", "Created"];
    case "cities":
      return ["Name", "Slug", "Country", "Status", "Created"];
    case "localities":
      return ["Name", "Slug", "City", "Status", "Created"];
    case "categories":
      return ["Name", "Slug", "Level", "Parent", "Status", "Created"];
    case "professionals":
      return ["Business Name", "User", "Location", "Status", "Verified", "Created"];
    default:
      return [];
  }
}

function renderTableRow(type: string, item: any) {
  switch (type) {
    case "countries":
      return (
        <>
          <TableCell className="font-medium" data-testid={`name-${item.id}`}>{item.name}</TableCell>
          <TableCell data-testid={`code-${item.id}`}>{item.code}</TableCell>
          <TableCell data-testid={`status-${item.id}`}>
            <Badge variant={item.isActive ? "default" : "secondary"}>
              {item.isActive ? "Active" : "Inactive"}
            </Badge>
          </TableCell>
          <TableCell data-testid={`created-${item.id}`}>
            {new Date(item.createdAt).toLocaleDateString()}
          </TableCell>
        </>
      );
    case "cities":
      return (
        <>
          <TableCell className="font-medium" data-testid={`name-${item.id}`}>{item.name}</TableCell>
          <TableCell data-testid={`slug-${item.id}`}>{item.slug || "N/A"}</TableCell>
          <TableCell data-testid={`country-${item.id}`}>-</TableCell>
          <TableCell data-testid={`status-${item.id}`}>
            <Badge variant={item.isActive ? "default" : "secondary"}>
              {item.isActive ? "Active" : "Inactive"}
            </Badge>
          </TableCell>
          <TableCell data-testid={`created-${item.id}`}>
            {new Date(item.createdAt).toLocaleDateString()}
          </TableCell>
        </>
      );
    case "localities":
      return (
        <>
          <TableCell className="font-medium" data-testid={`name-${item.id}`}>{item.name}</TableCell>
          <TableCell data-testid={`slug-${item.id}`}>{item.slug || "N/A"}</TableCell>
          <TableCell data-testid={`city-${item.id}`}>-</TableCell>
          <TableCell data-testid={`status-${item.id}`}>
            <Badge variant={item.isActive ? "default" : "secondary"}>
              {item.isActive ? "Active" : "Inactive"}
            </Badge>
          </TableCell>
          <TableCell data-testid={`created-${item.id}`}>
            {new Date(item.createdAt).toLocaleDateString()}
          </TableCell>
        </>
      );
    case "categories":
      return (
        <>
          <TableCell className="font-medium" data-testid={`name-${item.id}`}>{item.name}</TableCell>
          <TableCell data-testid={`slug-${item.id}`}>{item.slug}</TableCell>
          <TableCell data-testid={`level-${item.id}`}>{item.level}</TableCell>
          <TableCell data-testid={`parent-${item.id}`}>{item.parentId ? "Sub-category" : "Main"}</TableCell>
          <TableCell data-testid={`status-${item.id}`}>
            <Badge variant={item.isActive ? "default" : "secondary"}>
              {item.isActive ? "Active" : "Inactive"}
            </Badge>
          </TableCell>
          <TableCell data-testid={`created-${item.id}`}>
            {new Date(item.createdAt).toLocaleDateString()}
          </TableCell>
        </>
      );
    case "professionals":
      return (
        <>
          <TableCell className="font-medium" data-testid={`business-${item.id}`}>
            {item.businessName || "N/A"}
          </TableCell>
          <TableCell data-testid={`user-${item.id}`}>-</TableCell>
          <TableCell data-testid={`location-${item.id}`}>-</TableCell>
          <TableCell data-testid={`status-${item.id}`}>
            <Badge variant={item.isActive ? "default" : "secondary"}>
              {item.isActive ? "Active" : "Inactive"}
            </Badge>
          </TableCell>
          <TableCell data-testid={`verified-${item.id}`}>
            <Badge variant={item.isVerified ? "default" : "outline"}>
              {item.isVerified ? "Verified" : "Pending"}
            </Badge>
          </TableCell>
          <TableCell data-testid={`created-${item.id}`}>
            {new Date(item.createdAt).toLocaleDateString()}
          </TableCell>
        </>
      );
    default:
      return null;
  }
}

interface AddFormProps {
  type: string;
  onClose: () => void;
}

function AddForm({ type, onClose }: AddFormProps) {
  const [formData, setFormData] = useState<any>({});
  const { toast } = useToast();

  const mutation = useMutation({
    mutationFn: async (data: any) => {
      return await apiRequest("POST", getQueryKey(type), data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [getQueryKey(type)] });
      toast({
        title: "Success",
        description: `${type.slice(0, -1)} created successfully`,
      });
      onClose();
    },
    onError: () => {
      toast({
        title: "Error",
        description: `Failed to create ${type.slice(0, -1)}`,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" data-testid={`${type}-form`}>
      <div>
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          value={formData.name || ""}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
          data-testid="input-name"
        />
      </div>

      {type === "countries" && (
        <div>
          <Label htmlFor="code">Country Code</Label>
          <Input
            id="code"
            value={formData.code || ""}
            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
            placeholder="US, UK, etc."
            required
            data-testid="input-code"
          />
        </div>
      )}

      {(type === "cities" || type === "localities") && (
        <div>
          <Label htmlFor="slug">Slug</Label>
          <Input
            id="slug"
            value={formData.slug || ""}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            placeholder="url-friendly-name"
            required
            data-testid="input-slug"
          />
        </div>
      )}

      {type === "categories" && (
        <>
          <div>
            <Label htmlFor="slug">Slug</Label>
            <Input
              id="slug"
              value={formData.slug || ""}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              placeholder="url-friendly-name"
              required
              data-testid="input-slug"
            />
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description || ""}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              data-testid="input-description"
            />
          </div>
        </>
      )}

      <div className="flex justify-end space-x-2">
        <Button type="button" variant="outline" onClick={onClose} data-testid="button-cancel">
          Cancel
        </Button>
        <Button type="submit" disabled={mutation.isPending} data-testid="button-submit">
          {mutation.isPending ? "Creating..." : "Create"}
        </Button>
      </div>
    </form>
  );
}