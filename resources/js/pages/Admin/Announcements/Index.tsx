import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, usePage } from '@inertiajs/react';
import { SquareCheckBig } from 'lucide-react';
import { useState } from 'react';

const breadcrumbs = [
    {
        title: 'Admin Dashboard',
        href: '/admin/dashboard',
    },
    {
        title: 'Announcement',
        href: '/admin/announcements',
    },
];

export default function Index({ announcements = [] }) {
    const { flash } = usePage().props;
    const [dateFilter, setDateFilter] = useState('all');

    //  Available Filters
    const dateFilters = [
        { label: 'All', value: 'all' },
        { label: 'Today', value: 'today' },
        { label: 'Yesterday', value: 'yesterday' },
        { label: 'Last 7 Days', value: 'last7' },
        { label: 'Last 30 Days', value: 'last30' },
    ];

    //  Filtering logic
    const filteredAnnouncements = announcements.data.filter((a) => {
        if (!a.meeting_date) return false;

        const meetingDate = new Date(a.meeting_date);
        const today = new Date();
        const diffTime = today.getTime() - meetingDate.getTime();
        const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

        switch (dateFilter) {
            case 'today':
                return meetingDate.toDateString() === today.toDateString();
            case 'yesterday': {
                const yesterday = new Date();
                yesterday.setDate(today.getDate() - 1);
                return meetingDate.toDateString() === yesterday.toDateString();
            }
            case 'last7':
                return diffDays <= 7;
            case 'last30':
                return diffDays <= 30;
            default: // "all"
                return true;
        }
    });

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Admin Announcements" />

            {/*  Success Message */}
            <div className="m-4">
                {flash.message && (
                    <Alert>
                        <SquareCheckBig />
                        <AlertTitle>Notification!</AlertTitle>
                        <AlertDescription>{flash.message}</AlertDescription>
                    </Alert>
                )}
            </div>

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Announcement</h1>
                    <Link href={route('announcements.create')}>
                        <Button>Add Announcement</Button>
                    </Link>
                </div>

                <Card>
                    <CardContent className="overflow-x-auto p-6">
                        {/*  Date Filter */}
                        <div className="mb-4 flex flex-wrap items-center gap-2">
                            {dateFilters.map((filter) => (
                                <Button
                                    key={filter.value}
                                    size="sm"
                                    variant={dateFilter === filter.value ? 'default' : 'outline'}
                                    onClick={() => setDateFilter(filter.value)}
                                >
                                    {filter.label}
                                </Button>
                            ))}
                        </div>

                        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {filteredAnnouncements.length > 0 ? (
                                filteredAnnouncements.map((a) => (
                                    <div
                                        key={a.id}
                                        className="h-full transform rounded-2xl border bg-white p-6 text-center shadow-sm transition hover:-translate-y-2 hover:scale-[1.02] hover:shadow-xl dark:bg-gray-900"
                                    >
                                        {/* Profile Image
                                        <img
                                            alt="announcement"
                                            className="mb-4 inline-block h-20 w-20 rounded-full border-2 border-gray-200 bg-gray-100 object-cover object-center"
                                            src="https://via.placeholder.com/80"
                                        /> */}

                                        {/* Message */}
                                        <p className="leading-relaxed text-gray-600 dark:text-gray-300">{a.message}</p>

                                        <span className="mt-4 mb-2 inline-block h-1 w-10 rounded bg-indigo-500"></span>

                                        {/* Title + Type */}
                                        <h2 className="title-font text-sm font-semibold tracking-wider text-gray-900 dark:text-gray-100">
                                            {a.title}
                                        </h2>
                                        <p className="inline-block rounded bg-blue-600 px-2 py-0.5 text-xs font-bold text-white dark:bg-blue-900">
                                            {a.type}
                                        </p>

                                        {/* Dates */}
                                        <p className="mt-2 text-sm text-gray-500">
                                            📅 Meeting Date:{' '}
                                            {a.meeting_date
                                                ? new Date(a.meeting_date).toLocaleDateString('en-US', {
                                                      year: 'numeric',
                                                      month: 'long',
                                                      day: 'numeric',
                                                  })
                                                : 'Not set'}
                                        </p>

                                        <time className="mt-1 block text-xs text-gray-400">
                                            Posted:{' '}
                                            {new Date(a.created_at).toLocaleString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit',
                                            })}
                                        </time>

                                        {/*  Edit & Delete buttons */}
                                        <div className="mt-4 flex justify-center gap-2">
                                            <Link href={route('announcements.edit', a.id)}>
                                                <Button size="sm" variant="outline">
                                                    Edit
                                                </Button>
                                            </Link>
                                            <Link
                                                href={route('announcements.destroy', a.id)}
                                                method="delete"
                                                as="button"
                                                onClick={(e) => {
                                                    if (!confirm('Are you sure you want to delete this?')) {
                                                        e.preventDefault();
                                                    }
                                                }}
                                            >
                                                <Button className="bg-red-500 hover:bg-red-700" size="sm" variant="destructive">
                                                    Delete
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-center text-gray-500">No announcements found for the selected date.</p>
                            )}
                        </div>
                    </CardContent>

                    {/*  Pagination */}
                    <CardFooter className="mt-6 flex justify-center">
                        <div className="flex gap-2">
                            {announcements.links.map((link, i) => (
                                <Link
                                    key={i}
                                    href={link.url || '#'}
                                    className={`rounded px-3 py-1 ${link.active ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    </CardFooter>
                </Card>
            </div>
        </AppLayout>
    );
}
