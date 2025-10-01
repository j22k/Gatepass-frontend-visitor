import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { visitorService } from '../services/visitorService'
import Button from '../components/common/Button'
import Input from '../components/common/Input'
import { CheckCircle, Clock, XCircle } from 'lucide-react'

const TrackingPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [visitorRequest, setVisitorRequest] = useState(null)
  const [error, setError] = useState('')

  const onSubmit = async (data) => {
    try {
      const result = await visitorService.getVisitorRequestByTrackingCode(data.trackingCode)
      setVisitorRequest(result)
      setError('')
    } catch (err) {
      console.error('Error fetching visitor request:', err)
      setVisitorRequest(null)
      setError('Invalid tracking code or request not found.')
    }
  }

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'approved': return 'text-green-600 bg-green-100'
      case 'pending': return 'text-yellow-600 bg-yellow-100'
      case 'rejected': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'approved': return <CheckCircle className="w-5 h-5" />
      case 'pending': return <Clock className="w-5 h-5" />
      case 'rejected': return <XCircle className="w-5 h-5" />
      default: return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Nav */}
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-lg sm:text-xl font-bold text-gray-900">GatePass</h1>
            </div>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-4xl mx-auto mt-8 bg-white p-4 sm:p-6 rounded-lg shadow">
        <h2 className="text-2xl font-bold mb-6 text-center">Track Visitor Request</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            label="Tracking Code"
            placeholder="Enter your tracking code"
            {...register('trackingCode', { required: 'Tracking code is required' })}
            error={errors.trackingCode?.message}
          />
          <Button type="submit" className="w-full">
            Track Request
          </Button>
        </form>

        {error && <p className="mt-4 text-red-600 text-center">{error}</p>}

        {visitorRequest && (
          <div className="mt-8 p-4 border rounded bg-gray-50">
            <h3 className="text-lg font-semibold mb-4">Visitor Request Details</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <p><strong>Name:</strong> {visitorRequest.name}</p>
              <p><strong>Status:</strong> <span className={`inline-flex items-center px-2 py-1 rounded-full text-sm font-medium ${getStatusColor(visitorRequest.status)}`}>
                {getStatusIcon(visitorRequest.status)} {visitorRequest.status}
              </span></p>
              <p><strong>Date:</strong> {new Date(visitorRequest.date).toLocaleDateString()}</p>
              <p><strong>Visitor Type:</strong> {visitorRequest.visitorTypeName}</p>
              <p><strong>Warehouse:</strong> {visitorRequest.warehouseName}</p>
              <p><strong>Time Slot:</strong> {visitorRequest.timeSlotName}</p>
            </div>
            {visitorRequest.approvals && visitorRequest.approvals.length > 0 && (
              <div className="mt-6">
                <h4 className="text-md font-semibold mb-4">Approval Steps</h4>
                <div className="space-y-3">
                  {visitorRequest.approvals
                    .sort((a, b) => a.stepNo - b.stepNo)
                    .map((approval, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded bg-white">
                      <div className="flex items-center space-x-3">
                        <span className="font-medium">Step {approval.stepNo}:</span>
                        <span className="text-gray-700">{approval.approverName}</span>
                      </div>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-sm font-medium ${getStatusColor(approval.status)}`}>
                        {getStatusIcon(approval.status)} {approval.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default TrackingPage
