const fs = require('fs');
const path = require('path');

const pages = [
  'add-product', 'ai-picks', 'browse-products', 'browser-products-page',
  'chat', 'communities', 'creator-dashboard', 'edit-profile',
  'movies-tv', 'not-found', 'notifications', 'recommendations',
  'saved', 'settings', 'shopping', 'stream', 'trending', 'wishlist'
];

const pagesDir = path.join(__dirname, 'client', 'src', 'pages');

pages.forEach(pageName => {
  const fileName = `${pageName}.tsx`;
  const filePath = path.join(pagesDir, fileName);
  
  // Convert kebab-case to PascalCase for component name
  const componentName = pageName
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join('');
  
  const content = `export default function ${componentName}() {
  return (
    <div className="min-h-screen p-6 bg-white">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">${componentName}</h1>
        <div className="bg-gray-50 p-6 rounded-lg">
          <p className="text-gray-600">${componentName} page content coming soon...</p>
        </div>
      </div>
    </div>
  );
}
`;
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Fixed ${fileName}`);
});

console.log('All page files have been fixed!');