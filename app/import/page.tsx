'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, Upload, FileText, CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

type ImportState = 'idle' | 'uploading' | 'success' | 'error'

export default function ImportPage() {
  const [file, setFile] = useState<File | null>(null)
  const [state, setState] = useState<ImportState>('idle')
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState<string>('')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      if (selectedFile.type === 'text/csv' || selectedFile.name.endsWith('.csv')) {
        setFile(selectedFile)
        setError('')
        setState('idle')
      } else {
        setError('Please select a valid CSV file')
        setFile(null)
      }
    }
  }

  const handleUpload = async () => {
    if (!file) {
      setError('Please select a file first')
      return
    }

    setState('uploading')
    setError('')

    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('userId', 'demo-user') // In real app, get from auth

      const response = await fetch('/api/import/csv', {
        method: 'POST',
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Import failed')
      }

      setResult(data)
      setState('success')
    } catch (err) {
      console.error('Import error:', err)
      setError(err instanceof Error ? err.message : 'Failed to import file')
      setState('error')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">Import Data</h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-6 w-6 text-blue-600" />
              Upload Huckleberry CSV Export
            </CardTitle>
            <CardDescription>
              Import your baby tracking data from Huckleberry app CSV exports
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Instructions */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">How to export from Huckleberry:</h3>
              <ol className="space-y-1 text-sm text-blue-800 list-decimal list-inside">
                <li>Open the Huckleberry app</li>
                <li>Go to Settings → Export Data</li>
                <li>Select the date range you want to export</li>
                <li>Download the CSV file</li>
                <li>Upload it here</li>
              </ol>
            </div>

            {/* File Upload */}
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors">
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-upload"
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-sm font-medium text-gray-700 mb-1">
                    Click to select CSV file
                  </p>
                  <p className="text-xs text-gray-500">
                    Accepts .csv files from Huckleberry exports
                  </p>
                </label>
              </div>

              {file && (
                <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">{file.name}</p>
                      <p className="text-xs text-gray-500">
                        {(file.size / 1024).toFixed(1)} KB
                      </p>
                    </div>
                  </div>
                  <Button
                    onClick={handleUpload}
                    disabled={state === 'uploading'}
                  >
                    {state === 'uploading' ? 'Uploading...' : 'Upload'}
                  </Button>
                </div>
              )}
            </div>

            {/* Success Message */}
            {state === 'success' && result && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-green-900 mb-2">Import Successful!</h3>
                    <p className="text-sm text-green-800 mb-3">{result.message}</p>
                    {result.results && (
                      <div className="space-y-2">
                        {result.results.map((r: any, idx: number) => (
                          <div key={idx} className="text-sm text-green-700">
                            <strong>{r.childName}:</strong> {r.activitiesImported} activities imported
                          </div>
                        ))}
                      </div>
                    )}
                    <div className="mt-4">
                      <Button asChild>
                        <Link href="/dashboard">Go to Dashboard</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Error Message */}
            {state === 'error' && error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-red-600 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-900 mb-1">Import Failed</h3>
                    <p className="text-sm text-red-800">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* What gets imported */}
            <div className="border-t pt-6">
              <h3 className="font-semibold text-gray-900 mb-3">What data will be imported:</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="text-sm">
                  <p className="font-medium text-gray-700">✓ Feeding data</p>
                  <p className="text-gray-500 text-xs">Times, amounts, types</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-700">✓ Sleep sessions</p>
                  <p className="text-gray-500 text-xs">Duration, quality</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-700">✓ Diaper changes</p>
                  <p className="text-gray-500 text-xs">Type, frequency</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-700">✓ Growth measurements</p>
                  <p className="text-gray-500 text-xs">Weight, length, head</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-700">✓ Medications</p>
                  <p className="text-gray-500 text-xs">Name, dosage, time</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium text-gray-700">✓ Activities & milestones</p>
                  <p className="text-gray-500 text-xs">Development tracking</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
