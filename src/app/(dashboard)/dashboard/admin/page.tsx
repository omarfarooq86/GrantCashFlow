"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Trash2, Shield, Users, Building, Search } from "lucide-react";
import { toast } from "sonner";

interface UserData {
  id: string;
  name: string | null;
  email: string;
  role: string;
  createdAt: string;
  organization: { name: string; id: string } | null;
}

export default function AdminPage() {
  const [users, setUsers] = useState<UserData[]>([]);
  const [stats, setStats] = useState({ total: 0, admins: 0, withOrg: 0 });
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [promoteEmail, setPromoteEmail] = useState("");

  const fetchUsers = () => {
    fetch("/api/admin/users")
      .then((r) => r.json())
      .then((data) => {
        if (data.error) { toast.error(data.error); return; }
        setUsers(data.users || []);
        setStats(data.stats || { total: 0, admins: 0, withOrg: 0 });
        setLoading(false);
      });
  };

  useEffect(() => { fetchUsers(); }, []);

  const handleDelete = async (userId: string, email: string) => {
    if (!confirm(`Delete user ${email}? This cannot be undone.`)) return;
    const res = await fetch("/api/admin/users", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId }),
    });
    if (res.ok) { toast.success("User deleted"); fetchUsers(); }
    else { const d = await res.json(); toast.error(d.error); }
  };

  const handlePromote = async () => {
    if (!promoteEmail) return;
    const res = await fetch("/api/admin/promote", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: promoteEmail }),
    });
    if (res.ok) { toast.success(`${promoteEmail} is now admin`); setPromoteEmail(""); fetchUsers(); }
    else { const d = await res.json(); toast.error(d.error); }
  };

  const filtered = users.filter((u) =>
    !search || u.email.includes(search) || u.name?.includes(search) || u.organization?.name?.includes(search)
  );

  if (loading) return <div className="space-y-4"><Skeleton className="h-8 w-64" /><Skeleton className="h-96 w-full" /></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Admin Panel</h1>
          <p className="text-sm text-foreground/50">Manage users and permissions.</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card><CardContent className="pt-6"><p className="text-2xl font-bold">{stats.total}</p><p className="text-sm text-foreground/50">Total Users</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="text-2xl font-bold">{stats.admins}</p><p className="text-sm text-foreground/50">Admins</p></CardContent></Card>
        <Card><CardContent className="pt-6"><p className="text-2xl font-bold">{stats.withOrg}</p><p className="text-sm text-foreground/50">With Organization</p></CardContent></Card>
      </div>

      {/* Promote */}
      <Card>
        <CardHeader><CardTitle className="text-base">Make Admin</CardTitle></CardHeader>
        <CardContent className="flex gap-3">
          <Input placeholder="user@email.com" value={promoteEmail} onChange={(e) => setPromoteEmail(e.target.value)} />
          <Button onClick={handlePromote} disabled={!promoteEmail}><Shield className="mr-2 h-4 w-4" /> Promote</Button>
        </CardContent>
      </Card>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-foreground/30" />
        <Input placeholder="Search users..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      {/* User Table */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Organization</TableHead>
              <TableHead>Joined</TableHead>
              <TableHead className="w-[80px]"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((u) => (
              <TableRow key={u.id}>
                <TableCell>
                  <p className="font-medium text-sm">{u.name || "—"}</p>
                  <p className="text-xs text-foreground/40">{u.email}</p>
                </TableCell>
                <TableCell>
                  <Badge variant={u.role === "admin" ? "default" : "secondary"} className="text-xs">
                    {u.role}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-foreground/60">
                  {u.organization ? u.organization.name : "—"}
                </TableCell>
                <TableCell className="text-sm text-foreground/40">
                  {new Date(u.createdAt).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <Button variant="ghost" size="icon" className="text-red-400 hover:text-red-600" onClick={() => handleDelete(u.id, u.email)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
