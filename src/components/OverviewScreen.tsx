interface OverviewScreenProps {
  onViewDetails: (identityName: string) => void;
}

const mockIdentities = [
  { name: 'admin-service-account', risk: 'High', lastUsed: '2 days ago', services: 'S3, EC2, IAM' },
  { name: 'data-pipeline-role', risk: 'Medium', lastUsed: '1 week ago', services: 'S3, Glue' },
  { name: 'legacy-backup-user', risk: 'High', lastUsed: '90+ days', services: 'S3, EBS' },
  { name: 'dev-team-role', risk: 'Low', lastUsed: '1 hour ago', services: 'Lambda' },
  { name: 'analytics-service', risk: 'Medium', lastUsed: '3 days ago', services: 'S3, Athena' }
];

export function OverviewScreen({ onViewDetails }: OverviewScreenProps) {
  return (
    <div className="space-y-8">
      {/* Purpose Label */}
      <div className="bg-gray-50 p-4 text-sm text-gray-600 border-l-4 border-gray-300">
        <strong>Purpose:</strong> Help users quickly identify where IAM risk exists and what to investigate first
      </div>

      {/* Cloud Account Selector */}
      <div className="space-y-2">
        <label className="text-xs text-gray-500 uppercase">Cloud Account Selector</label>
        <div className="flex gap-3">
          <select className="border border-gray-300 px-3 py-2 text-sm text-gray-700 rounded">
            <option>AWS</option>
            <option>Azure</option>
            <option>GCP</option>
          </select>
          <select className="border border-gray-300 px-3 py-2 text-sm text-gray-700 rounded flex-1">
            <option>Production Account (123456)</option>
            <option>Staging Account (789012)</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="space-y-2">
        <label className="text-xs text-gray-500 uppercase">Summary Metrics</label>
        <div className="grid grid-cols-4 gap-4">
          <div className="border border-gray-300 p-4 rounded">
            <div className="text-3xl text-gray-900 mb-1">247</div>
            <div className="text-sm text-gray-600">Total Identities</div>
          </div>
          <div className="border border-gray-300 p-4 rounded">
            <div className="text-3xl text-gray-900 mb-1">42</div>
            <div className="text-sm text-gray-600">High-Risk Permissions</div>
          </div>
          <div className="border border-gray-300 p-4 rounded">
            <div className="text-3xl text-gray-900 mb-1">156</div>
            <div className="text-sm text-gray-600">Unused Permissions</div>
          </div>
          <div className="border border-gray-300 p-4 rounded">
            <div className="text-3xl text-gray-900 mb-1">18</div>
            <div className="text-sm text-gray-600">Admin Access</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="space-y-2">
        <label className="text-xs text-gray-500 uppercase">Filters</label>
        <div className="flex gap-3">
          <div>
            <label className="text-xs text-gray-600 block mb-1">Risk Level</label>
            <select className="border border-gray-300 px-3 py-2 text-sm text-gray-700 rounded">
              <option>All</option>
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-600 block mb-1">Unused Duration</label>
            <select className="border border-gray-300 px-3 py-2 text-sm text-gray-700 rounded">
              <option>All</option>
              <option>30+ days</option>
              <option>60+ days</option>
              <option>90+ days</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="text-xs text-gray-600 block mb-1">Search</label>
            <input
              type="text"
              placeholder="Search identities..."
              className="border border-gray-300 px-3 py-2 text-sm text-gray-700 rounded w-full"
            />
          </div>
        </div>
      </div>

      {/* Identity Table */}
      <div className="space-y-2">
        <label className="text-xs text-gray-500 uppercase">Identity List</label>
        <div className="border border-gray-300 rounded overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr className="border-b border-gray-300">
                <th className="text-left p-3 text-gray-700">Identity Name</th>
                <th className="text-left p-3 text-gray-700">Risk Level</th>
                <th className="text-left p-3 text-gray-700">Last Used</th>
                <th className="text-left p-3 text-gray-700">Services</th>
                <th className="text-left p-3 text-gray-700"></th>
              </tr>
            </thead>
            <tbody>
              {mockIdentities.map((identity, index) => (
                <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="p-3 text-gray-900">{identity.name}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-1 text-xs rounded ${
                        identity.risk === 'High'
                          ? 'bg-gray-900 text-white'
                          : identity.risk === 'Medium'
                          ? 'bg-gray-500 text-white'
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      {identity.risk}
                    </span>
                  </td>
                  <td className="p-3 text-gray-600">{identity.lastUsed}</td>
                  <td className="p-3 text-gray-600 text-xs">{identity.services}</td>
                  <td className="p-3">
                    <button
                      onClick={() => onViewDetails(identity.name)}
                      className="text-sm text-gray-700 underline hover:text-gray-900"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
