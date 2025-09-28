import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Admin Dashboard',
        href: '/admin/dashboard',
    },
    {
        title: 'Disaster Reports',
        href: '/residentuser/disaster-reports',
    },
];

interface DisasterReport {
    id: number;
    disaster_type: string;
    description: string;
    location: string;
    occurred_at: string;
    status: 'pending' | 'in-progress' | 'resolved';
    created_at: string;
    resolved_at: string | null;
    is_new: boolean;
    user: {
        name: string;
    };
}

interface PageProps {
    disasterReports: DisasterReport[];
    flash?: {
        message?: string;
    };
}

export default function Index() {
    const { disasterReports, flash } = usePage().props as PageProps;
    const [processingId, setProcessingId] = useState<number | null>(null);

    const handleResolve = (id: number) => {
        setProcessingId(id);
        router.post(
            `/admin/disaster-reports/${id}/resolve`,
            {},
            {
                onSuccess: () => {
                    setProcessingId(null);
                },
                onError: () => {
                    setProcessingId(null);
                },
            },
        );
    };

    const handleStatusUpdate = (id: number, status: string) => {
        setProcessingId(id);
        router.put(
            `/admin/disaster-reports/${id}`,
            { status },
            {
                onSuccess: () => {
                    setProcessingId(null);
                },
                onError: () => {
                    setProcessingId(null);
                },
            },
        );
    };

    const getStatusBadgeClasses = (status: string) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'in-progress':
                return 'bg-blue-100 text-blue-800';
            case 'resolved':
                return 'bg-green-100 text-green-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const formatDateTime = (dateString: string) => {
        const date = new Date(dateString);
        return {
            date: date.toLocaleDateString(),
            time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Disaster Report" />
            {/* Flash Message */}
            {flash?.message && (
                <div className="mb-4 rounded-md bg-green-50 p-4">
                    <div className="flex">
                        <div className="ml-3">
                            <p className="text-sm font-medium text-green-800">{flash.message}</p>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                {/*  Title Header */}
                <h1 className="text-center text-3xl font-bold text-red-600">Disaster Reports</h1>
                {disasterReports.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {disasterReports.map((disasterReport) => {
                            const reportedDateTime = formatDateTime(disasterReport.created_at);
                            const occurredDateTime = formatDateTime(disasterReport.occurred_at);
                            const resolvedDateTime = disasterReport.resolved_at ? formatDateTime(disasterReport.resolved_at) : null;

                            return (
                                <div
                                    key={disasterReport.id}
                                    className={`block max-w-sm transform rounded-lg border p-6 shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                                        disasterReport.is_new
                                            ? 'border-gray-700 bg-gray-900 text-white hover:bg-gray-800'
                                            : 'border-gray-200 bg-gray-100 text-gray-900 hover:bg-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700'
                                    }`}
                                >
                                    {/* Header with disaster type and NEW indicator */}
                                    <div className="mb-3 flex items-center justify-between">
                                        <h5
                                            className={`text-xl font-bold tracking-tight ${
                                                disasterReport.is_new ? 'text-white' : 'text-gray-900 dark:text-white'
                                            }`}
                                        >
                                            {disasterReport.disaster_type}
                                        </h5>
                                        {disasterReport.is_new && (
                                            <div className="flex items-center space-x-1">
                                                <span className="relative flex h-3 w-3">
                                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                                                    <span className="relative inline-flex h-3 w-3 rounded-full bg-red-500"></span>
                                                </span>
                                                <span className="text-xs font-semibold text-red-300">NEW</span>
                                            </div>
                                        )}
                                    </div>

                                    <div className="mb-3 flex items-center space-x-2">
                                        <span className={`text-sm ${disasterReport.is_new ? 'text-gray-300' : 'text-gray-600 dark:text-gray-400'}`}>
                                            Reported by: {disasterReport.user?.name}
                                        </span>
                                    </div>

                                    {/* Description */}
                                    <p className={`mb-4 font-normal ${disasterReport.is_new ? 'text-gray-300' : 'text-gray-700 dark:text-gray-400'}`}>
                                        {disasterReport.description.length > 100
                                            ? `${disasterReport.description.substring(0, 100)}...`
                                            : disasterReport.description}
                                    </p>

                                    {/* Details */}
                                    <div className="mb-4 space-y-2">
                                        <div className="flex items-center space-x-2">
                                            <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                                                />
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                                                />
                                            </svg>
                                            <span
                                                className={`text-sm ${disasterReport.is_new ? 'text-gray-300' : 'text-gray-600 dark:text-gray-400'}`}
                                            >
                                                {disasterReport.location}
                                            </span>
                                        </div>

                                        <div className="flex items-center space-x-2">
                                            <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                                />
                                            </svg>
                                            <div
                                                className={`text-sm ${disasterReport.is_new ? 'text-gray-300' : 'text-gray-600 dark:text-gray-400'}`}
                                            >
                                                <div>Occurred: {occurredDateTime.date}</div>
                                                <div className="text-xs opacity-75">{occurredDateTime.time}</div>
                                            </div>
                                        </div>

                                        <div className="flex items-center space-x-2">
                                            <svg className="h-4 w-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                                />
                                            </svg>
                                            <div
                                                className={`text-sm ${disasterReport.is_new ? 'text-gray-300' : 'text-gray-600 dark:text-gray-400'}`}
                                            >
                                                <div>Reported: {reportedDateTime.date}</div>
                                                <div className="text-xs opacity-75">{reportedDateTime.time}</div>
                                            </div>
                                        </div>

                                        {/* Resolved Date/Time */}
                                        {resolvedDateTime && (
                                            <div className="flex items-center space-x-2">
                                                <svg className="h-4 w-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                                <div className="text-sm text-green-600 dark:text-green-400">
                                                    <div className="font-medium">Resolved: {resolvedDateTime.date}</div>
                                                    <div className="text-xs opacity-75">{resolvedDateTime.time}</div>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Status Badge */}
                                    <div className="mb-4">
                                        <span
                                            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                                                disasterReport.is_new ? 'bg-white text-black' : getStatusBadgeClasses(disasterReport.status)
                                            }`}
                                        >
                                            {disasterReport.status.replace('-', ' ').toUpperCase()}
                                        </span>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex flex-wrap gap-2">
                                        {/* Status Update Buttons */}
                                        {disasterReport.status === 'pending' && (
                                            <button
                                                onClick={() => handleStatusUpdate(disasterReport.id, 'in-progress')}
                                                disabled={processingId === disasterReport.id}
                                                className="flex-1 rounded-md bg-blue-500 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                {processingId === disasterReport.id ? 'Processing...' : 'Start Progress'}
                                            </button>
                                        )}

                                        {/* Resolve Button */}
                                        {(disasterReport.status === 'pending' || disasterReport.status === 'in-progress') && (
                                            <button
                                                onClick={() => handleResolve(disasterReport.id)}
                                                disabled={processingId === disasterReport.id}
                                                className="flex min-w-[100px] items-center justify-center space-x-1 rounded-md bg-green-500 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-green-600 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                {processingId === disasterReport.id ? (
                                                    <>
                                                        <svg
                                                            className="h-4 w-4 animate-spin"
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            fill="none"
                                                            viewBox="0 0 24 24"
                                                        >
                                                            <circle
                                                                className="opacity-25"
                                                                cx="12"
                                                                cy="12"
                                                                r="10"
                                                                stroke="currentColor"
                                                                strokeWidth="4"
                                                            ></circle>
                                                            <path
                                                                className="opacity-75"
                                                                fill="currentColor"
                                                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                                                            ></path>
                                                        </svg>
                                                        <span>Resolving...</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                        </svg>
                                                        <span>Resolve</span>
                                                    </>
                                                )}
                                            </button>
                                        )}

                                        {/* Resolved Badge */}
                                        {disasterReport.status === 'resolved' && (
                                            <div className="flex flex-1 items-center justify-center space-x-1 rounded-md bg-green-100 px-3 py-2 text-sm font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                </svg>
                                                <span>Resolved</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
                        <svg className="mb-4 h-16 w-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                        </svg>
                        <h3 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">No disaster reports found</h3>
                        <p className="text-gray-500 dark:text-gray-400">No disaster reports have been submitted yet.</p>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
