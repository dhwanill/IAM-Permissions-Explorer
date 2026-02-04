import { useState } from 'react';

interface RemediationScreenProps {
  identityName: string;
  onBack: () => void;
  onComplete: () => void;
}

const mockRemediationItems = [
  {
    id: 1,
    permission: 'iam:CreateUser',
    action: 'Remove',
    impact: 'High',
    reason: 'Never used, privilege escalation risk',
    selected: true
  },
  {
    id: 2,
    permission: 'iam:AttachUserPolicy',
    action: 'Remove',
    impact: 'High',
    reason: 'Never used, privilege escalation risk',
    selected: true
  },
  {
    id: 3,
    permission: 'ec2:TerminateInstances',
    action: 'Remove',
    impact: 'Medium',
    reason: 'Not used in 120 days',
    selected: true
  }
];

export function RemediationScreen({ identityName, onBack, onComplete }: RemediationScreenProps) {
  const [selectedItems, setSelectedItems] = useState(
    mockRemediationItems.filter((item) => item.selected).map((item) => item.id)
  );
  const [approvalType, setApprovalType] = useState<'immediate' | 'review'>('immediate');

  const toggleItem = (id: number) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const selectedCount = selectedItems.length;
  const hasHighImpact = mockRemediationItems
    .filter((item) => selectedItems.includes(item.id))
    .some((item) => item.impact === 'High');

  return (
    <div className="space-y-8">
      {/* Purpose Label */}
      <div className="bg-gray-50 p-4 text-sm text-gray-600 border-l-4 border-gray-300">
        <strong>Purpose:</strong> Enable controlled, auditable remediation without breaking workloads
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button onClick={onBack} className="text-sm text-gray-700 underline">
          ← Back to Details
        </button>
        <div className="text-sm text-gray-600">
          Identity: <span className="text-gray-900">{identityName}</span>
        </div>
      </div>

      {/* Impact Warning */}
      {hasHighImpact && (
        <div className="border-l-4 border-gray-900 bg-gray-50 p-4">
          <div className="text-sm text-gray-900 mb-1">
            <strong>Impact Warning</strong>
          </div>
          <div className="text-sm text-gray-600">
            High-impact changes selected. Review carefully before applying.
          </div>
        </div>
      )}

      {/* Selection Summary */}
      <div className="flex justify-between items-center pb-4 border-b border-gray-300">
        <div className="text-sm text-gray-600">
          <strong>{selectedCount}</strong> permissions selected for remediation
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedItems(mockRemediationItems.map((item) => item.id))}
            className="text-xs text-gray-700 underline"
          >
            Select All
          </button>
          <button onClick={() => setSelectedItems([])} className="text-xs text-gray-700 underline">
            Clear
          </button>
        </div>
      </div>

      {/* Permissions to Remove/Modify */}
      <div className="space-y-2">
        <label className="text-xs text-gray-500 uppercase">Permissions to Remove/Modify</label>
        <div className="border border-gray-300 rounded overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr className="border-b border-gray-300">
                <th className="text-left p-3 w-12"></th>
                <th className="text-left p-3 text-gray-700">Permission</th>
                <th className="text-left p-3 text-gray-700">Action</th>
                <th className="text-left p-3 text-gray-700">Impact</th>
                <th className="text-left p-3 text-gray-700">Reason</th>
              </tr>
            </thead>
            <tbody>
              {mockRemediationItems.map((item) => (
                <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-3">
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(item.id)}
                      onChange={() => toggleItem(item.id)}
                      className="w-4 h-4"
                    />
                  </td>
                  <td className="p-3 text-gray-900 text-xs">{item.permission}</td>
                  <td className="p-3 text-gray-600 text-xs">{item.action}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 text-xs rounded ${
                        item.impact === 'High'
                          ? 'bg-gray-900 text-white'
                          : 'bg-gray-500 text-white'
                      }`}
                    >
                      {item.impact}
                    </span>
                  </td>
                  <td className="p-3 text-gray-600 text-xs">{item.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Review/Approval Options */}
      <div className="space-y-2">
        <label className="text-xs text-gray-500 uppercase">Review Options</label>
        <div className="border border-gray-300 rounded p-4">
          <div className="space-y-3">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="radio"
                name="approval"
                checked={approvalType === 'immediate'}
                onChange={() => setApprovalType('immediate')}
                className="mt-1"
              />
              <div className="text-sm">
                <div className="text-gray-900">Apply Immediately</div>
                <div className="text-gray-500 text-xs">Changes applied directly without review</div>
              </div>
            </label>
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="radio"
                name="approval"
                checked={approvalType === 'review'}
                onChange={() => setApprovalType('review')}
                className="mt-1"
              />
              <div className="text-sm">
                <div className="text-gray-900">Create Review Ticket</div>
                <div className="text-gray-500 text-xs">Send for security team approval</div>
              </div>
            </label>
          </div>

          {approvalType === 'review' && (
            <div className="mt-4 pt-4 border-t border-gray-300 space-y-2">
              <input
                type="text"
                placeholder="Ticket title"
                className="w-full border border-gray-300 px-3 py-2 text-sm rounded"
              />
              <textarea
                placeholder="Description"
                rows={3}
                className="w-full border border-gray-300 px-3 py-2 text-sm rounded"
              />
            </div>
          )}
        </div>
      </div>

      {/* Audit Log Preview */}
      <div className="space-y-2">
        <label className="text-xs text-gray-500 uppercase">Audit Log Preview</label>
        <div className="border border-gray-300 rounded p-4 bg-gray-50">
          <div className="text-xs text-gray-600 space-y-1">
            <div>Timestamp: 2024-02-04 10:23 UTC</div>
            <div>User: security-engineer@company.com</div>
            <div>Action: Permission Remediation</div>
            <div>Identity: {identityName}</div>
            <div>Changes: {selectedCount} permissions modified</div>
            <div>Approval: {approvalType === 'immediate' ? 'Direct application' : 'Pending review'}</div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-300">
        <button
          onClick={onBack}
          className="border border-gray-300 px-6 py-2 text-sm rounded hover:bg-gray-50"
        >
          Cancel
        </button>
        <button
          disabled={selectedCount === 0}
          className={`px-6 py-2 text-sm rounded ${
            selectedCount === 0
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-gray-900 text-white hover:bg-gray-700'
          }`}
        >
          {approvalType === 'immediate' ? 'Apply Changes' : 'Create Review Ticket'}
        </button>
      </div>
    </div>
  );
}
