import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Admin Dashboard',
        href: '/admin/dashboard',
    },
    {
        title: 'Complaints',
        href: '/admin/complaints',
    },
];

export default function Index() {
    const { complaints } = usePage().props as {
        complaints: {
            id: number;
            title: string;
            description: string;
            status: string;
            created_at: string;
            resolved_at?: string;
            user: { name: string };
            handler?: { name: string };
        }[];
    };

    const { put, processing } = useForm({});
    const [filter, setFilter] = useState<'all' | 'today' | 'yesterday' | 'older'>('all');

    function markResolved(complaintId: number) {
        put(route('complaints.resolve', complaintId));
    }

    // 🧮 Filtering logic
    const now = new Date();
    const todayStr = now.toDateString();
    const yesterdayStr = new Date(now.setDate(now.getDate() - 1)).toDateString();

    const filteredComplaints = complaints.filter((c) => {
        const cDate = new Date(c.created_at).toDateString();
        if (filter === 'today') return cDate === todayStr;
        if (filter === 'yesterday') return cDate === yesterdayStr;
        if (filter === 'older') return cDate !== todayStr && cDate !== yesterdayStr;
        return true; // all
    });

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Manage Complaints" />

            <div className="p-6">
                <h1 className="mb-4 text-2xl font-bold">Complaints Management</h1>

                {/* 🔎 Filter buttons */}
                <div className="mb-4 flex gap-2">
                    <Button variant={filter === 'all' ? 'default' : 'outline'} onClick={() => setFilter('all')}>
                        All
                    </Button>
                    <Button variant={filter === 'today' ? 'default' : 'outline'} onClick={() => setFilter('today')}>
                        Today
                    </Button>
                    <Button variant={filter === 'yesterday' ? 'default' : 'outline'} onClick={() => setFilter('yesterday')}>
                        Yesterday
                    </Button>
                    <Button variant={filter === 'older' ? 'default' : 'outline'} onClick={() => setFilter('older')}>
                        Older
                    </Button>
                </div>

                <Card>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>User</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Created</TableHead>
                                    <TableHead>Resolved</TableHead>
                                    <TableHead>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredComplaints.map((complaint) => (
                                    <TableRow
                                        key={complaint.id}
                                        className={complaint.status === 'pending' ? 'bg-blue-50 font-bold dark:bg-gray-900' : ''}
                                    >
                                        <TableCell>{complaint.user.name}</TableCell>
                                        <TableCell>{complaint.title}</TableCell>
                                        <TableCell>{complaint.description}</TableCell>
                                        <TableCell>
                                            <span
                                                className={`rounded px-2 py-1 text-white ${
                                                    complaint.status === 'resolved'
                                                        ? 'bg-green-500'
                                                        : complaint.status === 'pending'
                                                          ? 'bg-yellow-500'
                                                          : 'bg-gray-500'
                                                }`}
                                            >
                                                {complaint.status.charAt(0).toUpperCase() + complaint.status.slice(1)}
                                            </span>
                                        </TableCell>
                                        <TableCell>
                                            {new Date(complaint.created_at).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: '2-digit',
                                                day: '2-digit',
                                            })}
                                        </TableCell>
                                        <TableCell>
                                            {complaint.resolved_at
                                                ? new Date(complaint.resolved_at).toLocaleDateString('en-US', {
                                                      year: 'numeric',
                                                      month: '2-digit',
                                                      day: '2-digit',
                                                  })
                                                : '---'}
                                        </TableCell>
                                        <TableCell>
                                            {complaint.status !== 'resolved' && (
                                                <Button size="sm" variant="outline" onClick={() => markResolved(complaint.id)} disabled={processing}>
                                                    Mark Resolved
                                                </Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
