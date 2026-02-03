import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout'
import { Head } from '@inertiajs/react'
import { Card, CardHeader, CardTitle, CardContent } from "@/Components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Button } from '@/components/ui/button'
import { Switch } from '@/Components/ui/switch'
import { Input } from '@/components/ui/input'
import { SettingsIcon, SaveIcon } from 'lucide-react'
import { useState } from 'react'

const Settings = () => {
    // Example stateful settings (in real apps, wire to backend API)
    const [emailNotifications, setEmailNotifications] = useState(true)
    const [username, setUsername] = useState('')
    const [saving, setSaving] = useState(false)

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        // Simulate async save
        setTimeout(() => {
            setSaving(false)
            // Add toast or feedback if needed
        }, 900)
    }

    return (
        <AuthenticatedLayout
            header={
                <div className="flex items-center gap-2">
                    <SettingsIcon className="w-6 h-6" />
                    <h2 className="text-2xl font-bold leading-tight">Settings</h2>
                </div>
            }
        >
            <Head title="Settings" />

            <div className="py-10 bg-muted min-h-screen">
                <div className="mx-auto max-w-2xl px-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Account Settings</CardTitle>
                        </CardHeader>
                        <Separator />
                        <CardContent>
                            <form onSubmit={handleSave} className="space-y-8">
                                <div>
                                    <label className="block mb-1 font-medium" htmlFor="username">
                                        Username
                                    </label>
                                    <Input
                                        id="username"
                                        value={username}
                                        onChange={e => setUsername(e.target.value)}
                                        placeholder="Enter your username"
                                        autoComplete="username"
                                        className="max-w-md"
                                    />
                                </div>
                                <div className="flex items-center gap-3">
                                    <Switch
                                        id="email-notifications"
                                        checked={emailNotifications}
                                        onCheckedChange={setEmailNotifications}
                                    />
                                    <label htmlFor="email-notifications" className="select-none cursor-pointer">
                                        Enable email notifications
                                    </label>
                                </div>
                                <Button type="submit" disabled={saving} className="gap-2">
                                    <SaveIcon className="w-4 h-4" />
                                    {saving ? "Saving…" : "Save Changes"}
                                </Button>
                            </form>
                            <Separator className="my-8" />
                            <div className="text-muted-foreground">
                                Change your username or toggle email notifications for new updates.<br />
                                More preferences coming soon.
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </AuthenticatedLayout>
    )
}

export default Settings