// Helper script to get your local IP address
const os = require('os');

const networkInterfaces = os.networkInterfaces();
const addresses = [];

for (const interfaceName in networkInterfaces) {
  for (const iface of networkInterfaces[interfaceName]) {
    // Skip internal (loopback) and non-IPv4 addresses
    if (iface.family === 'IPv4' && !iface.internal) {
      addresses.push(iface.address);
    }
  }
}

if (addresses.length > 0) {
  console.log('\n📡 Your local IP addresses:');
  addresses.forEach(ip => {
    console.log(`   ${ip}`);
  });
  console.log('\n💡 Your friends can access the site at:');
  addresses.forEach(ip => {
    console.log(`   http://${ip}:3000`);
  });
  console.log('\n⚠️  Make sure both frontend and backend are running!');
  console.log('   Frontend: npm run dev');
  console.log('   Backend: npm run server\n');
} else {
  console.log('Could not find local IP address. Make sure you are connected to a network.');
}

