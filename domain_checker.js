/* eslint-disable */
const dns = require('dns');
const fs = require('fs');

// Configuration
const ISP_DNS_LIST = ['8.8.8.8', '8.8.4.4']; // Example Google DNS, replace with actual ISP DNS
const BLOCK_IPS = ['192.168.1.1', '10.0.0.1']; // Example blocked IPs, replace with actual list

// Read domains from domains.json
let domains = [];
try {
  const data = fs.readFileSync('domains.json', 'utf8');
  domains = JSON.parse(data);
} catch (err) {
  console.error('Error reading domains.json:', err.message);
  process.exit(1);
}

// Set DNS servers
dns.setServers(ISP_DNS_LIST);

// Function to check if IP is blocked
function isBlocked(ip) {
  return BLOCK_IPS.includes(ip);
}

// Function to check domain
function checkDomain(domain) {
  return new Promise((resolve) => {
    dns.resolve4(domain, (err, addresses) => {
      if (err) {
        console.log(`Error resolving ${domain}: ${err.message}`);
        resolve({ domain, blocked: false, error: err.message });
        return;
      }

      const blocked = addresses.some(ip => isBlocked(ip));
      if (blocked) {
        console.log(`NOTICE: Domain ${domain} is blocked! Resolved to: ${addresses.join(', ')}`);
      } else {
        console.log(`Domain ${domain} is not blocked. Resolved to: ${addresses.join(', ')}`);
      }

      resolve({ domain, blocked, ips: addresses });
    });
  });
}

// Main function
async function main() {
  console.log('Starting domain checker bot...');
  console.log(`Checking ${domains.length} domains using DNS servers: ${ISP_DNS_LIST.join(', ')}`);
  console.log(`Blocked IPs: ${BLOCK_IPS.join(', ')}\n`);

  const results = [];
  for (const domain of domains) {
    const result = await checkDomain(domain);
    results.push(result);
    // Add delay to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 100));
  }

  const blockedCount = results.filter(r => r.blocked).length;
  console.log(`\nSummary: ${blockedCount} out of ${domains.length} domains are blocked.`);
}

// Run the bot
main().catch(console.error);
