interface DetailsScreenProps {
  identityName: string;
  onRemediate: () => void;
  onBack: () => void;
}

const mockUsedPermissions = [
  { action: 's3:GetObject', lastUsed: '2 days ago' },
  { action: 's3:PutObject', lastUsed: '2 days ago' },
  { action: 'lambda:InvokeFunction', lastUsed: '1 hour ago' }
];

const mockUnusedPermissions = [
  { action: 'iam:CreateUser', lastUsed: 'Never', risk: 'High' },
  { action: 'iam:AttachUserPolicy', lastUsed: 'Never', risk: 'High' },
  { action: 'ec2:TerminateInstances', lastUsed: '120 days ago', risk: 'Medium' }
];

export function DetailsScreen({ identityName, onRemediate, onBack }: DetailsScreenProps) {
  return (
    <div className="space-y-8">
      {/* Purpose Label */}
      <div className="bg-gray-50 p-4 text-sm text-gray-600 border-l-4 border-gray-300">
        <strong>Purpose:</strong> Help users understand why permissions are risky before taking action
      </div>

      {/* Navigation */}
      <div className="flex justify-between items-center">
        <button onClick={onBack} className="text-sm text-gray-700 underline">
          ← Back to Overview
        </button>
        <button
          onClick={onRemediate}
          className="bg-gray-900 text-white px-4 py-2 text-sm rounded hover:bg-gray-700"
        >
          Remediate
        </button>
      </div>

      {/* Identity Metadata */}
      <div className="space-y-2">
        <label className="text-xs text-gray-500 uppercase">Identity Metadata</label>
        <div className="border border-gray-300 rounded p-4">
          <div className="text-xl text-gray-900 mb-4">{identityName}</div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
            <div className="flex">
              <span className="text-gray-500 w-32">Type:</span>
              <span className="text-gray-900">Service Account</span>
            </div>
            <div className="flex">
              <span className="text-gray-500 w-32">Account ID:</span>
              <span className="text-gray-900">123456789012</span>
            </div>
            <div className="flex">
              <span className="text-gray-500 w-32">Created:</span>
              <span className="text-gray-900">2023-03-15</span>
            </div>
            <div className="flex">
              <span className="text-gray-500 w-32">Last Activity:</span>
              <span className="text-gray-900">2024-02-02 14:23 UTC</span>
            </div>
          </div>
        </div>
      </div>

      {/* Attached Policies */}
      <div className="space-y-2">
        <label className="text-xs text-gray-500 uppercase">Attached Policies</label>
        <div className="border border-gray-300 rounded p-4">
          <ul className="space-y-2 text-sm">
            <li className="flex justify-between">
              <span className="text-gray-900">AdminFullAccess</span>
              <span className="text-gray-500 text-xs">AWS Managed</span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray-900">S3ReadWritePolicy</span>
              <span className="text-gray-500 text-xs">Custom</span>
            </li>
            <li className="flex justify-between">
              <span className="text-gray-900">LambdaExecutionRole</span>
              <span className="text-gray-500 text-xs">AWS Managed</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Used vs Unused Permissions */}
      <div className="grid grid-cols-2 gap-6">
        {/* Used Permissions */}
        <div className="space-y-2">
          <label className="text-xs text-gray-500 uppercase">Used Permissions (3)</label>
          <div className="border border-gray-300 rounded">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr className="border-b border-gray-300">
                  <th className="text-left p-3 text-gray-700">Action</th>
                  <th className="text-left p-3 text-gray-700">Last Used</th>
                </tr>
              </thead>
              <tbody>
                {mockUsedPermissions.map((perm, index) => (
                  <tr key={index} className="border-b border-gray-200">
                    <td className="p-3 text-gray-900 text-xs">{perm.action}</td>
                    <td className="p-3 text-gray-600 text-xs">{perm.lastUsed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Unused Permissions */}
        <div className="space-y-2">
          <label className="text-xs text-gray-500 uppercase">Unused Permissions (3)</label>
          <div className="border border-gray-300 rounded">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr className="border-b border-gray-300">
                  <th className="text-left p-3 text-gray-700">Action</th>
                  <th className="text-left p-3 text-gray-700">Risk</th>
                </tr>
              </thead>
              <tbody>
                {mockUnusedPermissions.map((perm, index) => (
                  <tr key={index} className="border-b border-gray-200">
                    <td className="p-3 text-gray-900 text-xs">{perm.action}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-1 text-xs rounded ${
                          perm.risk === 'High'
                            ? 'bg-gray-900 text-white'
                            : 'bg-gray-500 text-white'
                        }`}
                      >
                        {perm.risk}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Usage Timeline */}
      <div className="space-y-2">
        <label className="text-xs text-gray-500 uppercase">Usage Timeline</label>
        <div className="border border-gray-300 rounded p-4">
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-gray-900 rounded-full"></div>
              <span className="text-gray-900">2 days ago</span>
              <span className="text-gray-500 text-xs">s3:GetObject</span>
            </div>
            <div className="flex-1 h-px bg-gray-300"></div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              <span className="text-gray-900">7 days ago</span>
              <span className="text-gray-500 text-xs">lambda:InvokeFunction</span>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Indicators */}
      <div className="space-y-2">
        <label className="text-xs text-gray-500 uppercase">Risk Indicators</label>
        <div className="border border-gray-300 rounded p-4">
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-gray-900">•</span>
              <div>
                <div className="text-gray-900">Privilege Escalation Risk</div>
                <div className="text-gray-500 text-xs">iam:CreateUser and iam:AttachUserPolicy allow creating new admin users</div>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-900">•</span>
              <div>
                <div className="text-gray-900">Admin Access Detected</div>
                <div className="text-gray-500 text-xs">AdminFullAccess policy grants unrestricted permissions</div>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gray-900">•</span>
              <div>
                <div className="text-gray-900">Sensitive Resource Access</div>
                <div className="text-gray-500 text-xs">Can terminate production EC2 instances</div>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Recommended Actions */}
      <div className="space-y-2">
        <label className="text-xs text-gray-500 uppercase">Recommended Actions</label>
        <div className="border border-gray-300 rounded p-4 bg-gray-50">
          <ul className="space-y-2 text-sm">
            <li className="text-gray-900">1. Remove 3 unused permissions</li>
            <li className="text-gray-900">2. Replace AdminFullAccess with least-privilege policy</li>
            <li className="text-gray-900">3. Add resource-level restrictions to EC2 permissions</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
