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
        title: 'Residents',
        href: '/admin/residents',
    },
];

export default function Index({ residents = { data: [] } }) {
    const { flash } = usePage().props;
    console.log(flash);

    const [search, setSearch] = useState('');

    // simple frontend filter
    const filteredResidents = residents.data.filter(
        (resident) =>
            resident.first_name.toLowerCase().includes(search.toLowerCase()) ||
            (resident.middle_name || '').toLowerCase().includes(search.toLowerCase()) ||
            resident.last_name.toLowerCase().includes(search.toLowerCase()) ||
            (resident.suffix || '').toLowerCase().includes(search.toLowerCase()) ||
            resident.zone.toLowerCase().includes(search.toLowerCase()) ||
            resident.contact_no.toLowerCase().includes(search.toLowerCase()) ||
            (resident.email || '').toLowerCase().includes(search.toLowerCase()),
    );

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Admin Residents" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {/* ✅ Success Message */}
                <div className="m-4">
                    {flash.message && (
                        <Alert>
                            <SquareCheckBig />
                            <AlertTitle>Notification!</AlertTitle>
                            <AlertDescription>{flash.message}</AlertDescription>
                        </Alert>
                    )}
                </div>

                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Residents</h1>
                    <Link href={route('admin.residents.create')}>
                        <Button>Add Resident</Button>
                    </Link>
                </div>

                <Card>
                    <CardContent className="overflow-x-auto p-4">
                        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                            {/* 🔍 Search Bar */}
                            <div className="bg-white pb-4 dark:bg-gray-900">
                                <label htmlFor="table-search" className="sr-only">
                                    Search
                                </label>
                                <div className="relative mt-1">
                                    <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3">
                                        <svg
                                            className="h-4 w-4 text-gray-500 dark:text-gray-400"
                                            aria-hidden="true"
                                            xmlns="http://www.w3.org/2000/svg"
                                            fill="none"
                                            viewBox="0 0 20 20"
                                        >
                                            <path
                                                stroke="currentColor"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="2"
                                                d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                                            />
                                        </svg>
                                    </div>
                                    <input
                                        type="text"
                                        id="table-search"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        className="block w-80 rounded-lg border border-gray-300 bg-gray-50 ps-10 pt-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                                        placeholder="Search residents..."
                                    />
                                </div>
                            </div>

                            {/* 🏠 Residents Table */}
                            <table className="w-full text-left text-sm text-gray-500 dark:text-gray-400">
                                <thead className="bg-gray-50 text-xs text-gray-700 uppercase dark:bg-gray-700 dark:text-gray-400">
                                    <tr>
                                        <th scope="col" className="px-6 py-3">
                                            First Name
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Middle Name
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Last Name
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Suffix
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Age
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Gender
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Zone
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Household #
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Contact
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Email Address
                                        </th>
                                        <th scope="col" className="px-6 py-3">
                                            Action
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredResidents.length > 0 ? (
                                        filteredResidents.map((resident) => (
                                            <tr
                                                key={resident.id}
                                                className="border-b bg-white hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-600"
                                            >
                                                <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">{resident.first_name}</td>
                                                <td className="px-6 py-4">{resident.middle_name || '-'}</td>
                                                <td className="px-6 py-4">{resident.last_name}</td>
                                                <td className="px-6 py-4">{resident.suffix || '-'}</td>
                                                <td className="px-6 py-4">{resident.age}</td>
                                                <td className="px-6 py-4 capitalize">{resident.gender}</td>
                                                <td className="px-6 py-4">{resident.zone}</td>
                                                <td className="px-6 py-4">{resident.household_no}</td>
                                                <td className="px-6 py-4">{resident.contact_no}</td>
                                                <td className="px-6 py-4">{resident.email}</td>
                                                <td className="flex gap-2 px-6 py-4">
                                                    <Link href={route('admin.residents.edit', resident.id)}>
                                                        <Button variant="outline" size="sm">
                                                            Edit
                                                        </Button>
                                                    </Link>
                                                    <Link
                                                        href={route('admin.residents.destroy', resident.id)}
                                                        method="delete"
                                                        as="button"
                                                        onBefore={() => confirm('Are you sure you want to delete this resident?')}
                                                    >
                                                        <Button className="bg-red-500 hover:bg-red-700" variant="destructive" size="sm">
                                                            Delete
                                                        </Button>
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="10" className="py-6 text-center text-gray-400">
                                                No residents found
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                    <CardFooter className="mt-4 flex justify-center">
                        {/* Pagination */}
                        {residents.links && (
                            <div>
                                {residents.links.map((link, index) => (
                                    <Link
                                        key={index}
                                        href={link.url || '#'}
                                        className={`mx-1 rounded border px-3 py-2 ${
                                            link.active
                                                ? 'border-blue-500 bg-blue-500 text-white'
                                                : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-50'
                                        } ${!link.url ? 'cursor-not-allowed opacity-50' : ''}`}
                                        preserveScroll
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                    />
                                ))}
                            </div>
                        )}
                    </CardFooter>
                </Card>
            </div>
        </AppLayout>
    );
}
