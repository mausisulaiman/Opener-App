import React, { useState, createElement } from 'react';
import { FileText, Download, CheckCircle, Clock, AlertCircle } from 'lucide-react';
import { Contract } from '../data/mockContracts';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { useAuth } from '../hooks/useAuth';
interface ContractViewerProps {
  contract: Contract;
  onSign?: (contractId: string) => void;
  showSignButton?: boolean;
}
export function ContractViewer({
  contract,
  onSign,
  showSignButton = false
}: ContractViewerProps) {
  const {
    user
  } = useAuth();
  const [isExpanded, setIsExpanded] = useState(false);
  const needsSignature = user && (contract.terms.artistId === user.id && !contract.artistSignature || contract.terms.promoterId === user.id && !contract.promoterSignature);
  const getStatusBadge = () => {
    switch (contract.status) {
      case 'active':
        return <Badge variant="success">Active</Badge>;
      case 'pending_signatures':
        return <Badge variant="default" className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
            Pending Signatures
          </Badge>;
      case 'completed':
        return <Badge variant="default" className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
            Completed
          </Badge>;
      case 'cancelled':
        return <Badge variant="outline">Cancelled</Badge>;
      case 'disputed':
        return <Badge variant="default" className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
            Disputed
          </Badge>;
      default:
        return <Badge variant="secondary">{contract.status}</Badge>;
    }
  };
  const handleDownload = () => {
    const contractText = generateContractText(contract);
    const blob = new Blob([contractText], {
      type: 'text/plain'
    });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `contract-${contract.id}.txt`;
    link.click();
  };
  const handleSign = () => {
    if (user && onSign) {
      const userName = user.type === 'artist' ? user.bandName || user.name : user.name;
      onSign(contract.id);
    }
  };
  return <Card className="p-6">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center">
            <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <h3 className="font-bold text-gray-900 dark:text-white mb-1">
              Performance Contract
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {contract.terms.venue} •{' '}
              {new Date(contract.terms.showDate).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {getStatusBadge()}
          <Button variant="ghost" size="sm" onClick={handleDownload}>
            <Download className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Signature Status Alert */}
      {needsSignature && showSignButton && <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-900/50 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 dark:text-yellow-400 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-yellow-900 dark:text-yellow-100 mb-1">
                Signature Required
              </p>
              <p className="text-sm text-yellow-800 dark:text-yellow-200 mb-3">
                Please review and sign this contract to confirm the booking.
              </p>
              <Button size="sm" onClick={handleSign}>
                <CheckCircle className="w-4 h-4 mr-2" />
                Sign Contract
              </Button>
            </div>
          </div>
        </div>}

      {/* Key Terms Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
            Artist
          </p>
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {contract.terms.artistName}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
            Promoter
          </p>
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {contract.terms.promoterName}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
            Compensation
          </p>
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {contract.terms.compensationType === 'paid' && `$${contract.terms.totalAmount}`}
            {contract.terms.compensationType === 'door-split' && `${contract.terms.doorSplitPercentage}% Door Split`}
            {contract.terms.compensationType === 'exposure' && 'Exposure'}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">
            Set Length
          </p>
          <p className="text-sm font-medium text-gray-900 dark:text-white">
            {contract.terms.setLength} minutes
          </p>
        </div>
      </div>

      {/* Signatures */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2 mb-2">
            {contract.artistSignature ? <CheckCircle className="w-4 h-4 text-green-500" /> : <Clock className="w-4 h-4 text-gray-400" />}
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              Artist Signature
            </p>
          </div>
          {contract.artistSignature ? <div className="text-xs text-gray-600 dark:text-gray-400">
              <p className="font-medium text-gray-900 dark:text-white mb-1">
                {contract.artistSignature.userName}
              </p>
              <p>
                Signed:{' '}
                {new Date(contract.artistSignature.signedAt).toLocaleString()}
              </p>
            </div> : <p className="text-xs text-gray-500 dark:text-gray-400">
              Awaiting signature
            </p>}
        </div>

        <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-2 mb-2">
            {contract.promoterSignature ? <CheckCircle className="w-4 h-4 text-green-500" /> : <Clock className="w-4 h-4 text-gray-400" />}
            <p className="text-sm font-semibold text-gray-900 dark:text-white">
              Promoter Signature
            </p>
          </div>
          {contract.promoterSignature ? <div className="text-xs text-gray-600 dark:text-gray-400">
              <p className="font-medium text-gray-900 dark:text-white mb-1">
                {contract.promoterSignature.userName}
              </p>
              <p>
                Signed:{' '}
                {new Date(contract.promoterSignature.signedAt).toLocaleString()}
              </p>
            </div> : <p className="text-xs text-gray-500 dark:text-gray-400">
              Awaiting signature
            </p>}
        </div>
      </div>

      {/* Expandable Full Contract */}
      <div>
        <button onClick={() => setIsExpanded(!isExpanded)} className="w-full text-left text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 mb-2">
          {isExpanded ? '▼' : '▶'} View Full Contract Terms
        </button>

        {isExpanded && <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700 text-sm space-y-4">
            <ContractSection title="Performance Details">
              <ContractRow label="Date" value={new Date(contract.terms.showDate).toLocaleDateString()} />
              <ContractRow label="Venue" value={contract.terms.venue} />
              <ContractRow label="Address" value={contract.terms.venuAddress} />
              <ContractRow label="Load-in Time" value={contract.terms.loadInTime} />
              <ContractRow label="Sound Check" value={contract.terms.soundCheckTime} />
              <ContractRow label="Doors" value={contract.terms.doorsTime} />
              <ContractRow label="Set Time" value={contract.terms.setTime} />
              <ContractRow label="Set Length" value={`${contract.terms.setLength} minutes`} />
            </ContractSection>

            <ContractSection title="Compensation">
              <ContractRow label="Type" value={contract.terms.compensationType} />
              {contract.terms.totalAmount && <>
                  <ContractRow label="Total Amount" value={`$${contract.terms.totalAmount}`} />
                  <ContractRow label="Deposit (25%)" value={`$${contract.terms.depositAmount}`} />
                  <ContractRow label="Final Payment (75%)" value={`$${contract.terms.finalPaymentAmount}`} />
                </>}
              {contract.terms.doorSplitPercentage && <ContractRow label="Door Split" value={`${contract.terms.doorSplitPercentage}%`} />}
            </ContractSection>

            <ContractSection title="Technical Requirements">
              <ContractRow label="Backline" value={contract.terms.backline.join(', ')} />
              <ContractRow label="Inputs" value={contract.terms.inputs.toString()} />
              <ContractRow label="Monitors" value={contract.terms.monitors.toString()} />
              {contract.terms.specialRequests && <ContractRow label="Special Requests" value={contract.terms.specialRequests} />}
            </ContractSection>

            <ContractSection title="Cancellation Policy">
              <ContractRow label="Full Refund" value={`${contract.terms.cancellationPolicy.fullRefundDays}+ days before show`} />
              <ContractRow label="Partial Refund" value={`${contract.terms.cancellationPolicy.partialRefundDays}-${contract.terms.cancellationPolicy.fullRefundDays - 1} days: ${contract.terms.cancellationPolicy.partialRefundPercentage}% refund`} />
              <ContractRow label="No Refund" value={`Less than ${contract.terms.cancellationPolicy.partialRefundDays} days`} />
              <ContractRow label="Force Majeure" value={contract.terms.cancellationPolicy.forceMajeureClause ? 'Full refund with documentation' : 'Not included'} />
            </ContractSection>

            <ContractSection title="Additional Terms">
              <ContractRow label="Merchandise Sales" value={contract.terms.merchandiseSalesAllowed ? 'Allowed' : 'Not allowed'} />
              <ContractRow label="Guest List" value={`${contract.terms.guestListAllotment} spots`} />
              <ContractRow label="Parking" value={contract.terms.parkingProvided ? 'Provided' : 'Not provided'} />
              <ContractRow label="Green Room" value={contract.terms.greenRoomProvided ? 'Provided' : 'Not provided'} />
              <ContractRow label="Meals" value={contract.terms.mealsProvided ? 'Provided' : 'Not provided'} />
            </ContractSection>

            <ContractSection title="Legal">
              <ContractRow label="Dispute Resolution" value={contract.terms.disputeResolutionMethod} />
              <ContractRow label="Governing Law" value={contract.terms.governingLaw} />
            </ContractSection>
          </div>}
      </div>
    </Card>;
}
function ContractSection({
  title,
  children
}: {
  title: string;
  children: React.ReactNode;
}) {
  return <div>
      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h4>
      <div className="space-y-1">{children}</div>
    </div>;
}
function ContractRow({
  label,
  value
}: {
  label: string;
  value: string;
}) {
  return <div className="flex justify-between text-xs">
      <span className="text-gray-600 dark:text-gray-400">{label}:</span>
      <span className="text-gray-900 dark:text-white font-medium">{value}</span>
    </div>;
}
function generateContractText(contract: Contract): string {
  return `PERFORMANCE CONTRACT

Contract ID: ${contract.id}
Status: ${contract.status}

PARTIES:
Artist: ${contract.terms.artistName}
Promoter: ${contract.terms.promoterName}

PERFORMANCE DETAILS:
Date: ${new Date(contract.terms.showDate).toLocaleDateString()}
Venue: ${contract.terms.venue}
Address: ${contract.terms.venuAddress}
Load-in: ${contract.terms.loadInTime}
Sound Check: ${contract.terms.soundCheckTime}
Doors: ${contract.terms.doorsTime}
Set Time: ${contract.terms.setTime}
Set Length: ${contract.terms.setLength} minutes

COMPENSATION:
Type: ${contract.terms.compensationType}
${contract.terms.totalAmount ? `Total: $${contract.terms.totalAmount}` : ''}
${contract.terms.depositAmount ? `Deposit: $${contract.terms.depositAmount}` : ''}
${contract.terms.doorSplitPercentage ? `Door Split: ${contract.terms.doorSplitPercentage}%` : ''}

CANCELLATION POLICY:
- ${contract.terms.cancellationPolicy.fullRefundDays}+ days: 100% refund
- ${contract.terms.cancellationPolicy.partialRefundDays}-${contract.terms.cancellationPolicy.fullRefundDays - 1} days: ${contract.terms.cancellationPolicy.partialRefundPercentage}% refund
- Less than ${contract.terms.cancellationPolicy.partialRefundDays} days: No refund
- Force Majeure: ${contract.terms.cancellationPolicy.forceMajeureClause ? 'Full refund with documentation' : 'Not included'}

SIGNATURES:
Artist: ${contract.artistSignature ? `Signed by ${contract.artistSignature.userName} on ${new Date(contract.artistSignature.signedAt).toLocaleString()}` : 'Pending'}
Promoter: ${contract.promoterSignature ? `Signed by ${contract.promoterSignature.userName} on ${new Date(contract.promoterSignature.signedAt).toLocaleString()}` : 'Pending'}

Generated: ${new Date().toLocaleString()}
`;
}