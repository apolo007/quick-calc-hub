import { CalculatorConfig } from '@/types/calculator';

export const techCalculators: CalculatorConfig[] = [
  {
    slug: 'binary-to-decimal',
    title: 'Binary to Decimal Converter',
    description: 'Convert binary numbers to decimal instantly. Also shows hexadecimal and octal equivalents.',
    category: 'tech',
    icon: 'Binary',
    keywords: ['binary to decimal', 'binary converter', 'binary to decimal calculator'],
    fields: [
      { name: 'binary', label: 'Binary Number', type: 'text', defaultValue: '11011011', placeholder: 'e.g. 10110' },
    ],
    calculate: (v) => {
      const clean = String(v.binary).replace(/[^01]/g, '');
      if (!clean) return [{ label: 'Please enter a valid binary number', value: '', highlight: true }];
      const dec = parseInt(clean, 2);
      return [
        { label: 'Decimal', value: dec.toLocaleString('en-IN'), highlight: true },
        { label: 'Hexadecimal', value: '0x' + dec.toString(16).toUpperCase() },
        { label: 'Octal', value: '0o' + dec.toString(8) },
        { label: 'Binary (clean)', value: clean },
      ];
    },
    formula: 'Decimal = Σ(bit × 2^position)',
    formulaExplanation: 'Each binary digit is multiplied by 2 raised to its position (from right, starting at 0), then summed.',
    example: { input: 'Binary: 11011011', output: 'Decimal: 219 | Hex: 0xDB' },
    faqs: [
      { question: 'How to convert binary to decimal?', answer: 'Multiply each bit by 2 raised to its position (starting from 0 on the right) and add all values. Example: 1101 = 1×8 + 1×4 + 0×2 + 1×1 = 13.' },
    ],
    relatedSlugs: ['decimal-to-binary', 'data-storage-converter'],
  },
  {
    slug: 'decimal-to-binary',
    title: 'Decimal to Binary Converter',
    description: 'Convert decimal numbers to binary. Also shows hexadecimal and octal representations.',
    category: 'tech',
    icon: 'Hash',
    keywords: ['decimal to binary', 'number to binary converter'],
    fields: [
      { name: 'decimal', label: 'Decimal Number', type: 'number', defaultValue: 219, min: 0, max: 2147483647 },
    ],
    calculate: (v) => {
      const n = Math.floor(v.decimal);
      return [
        { label: 'Binary', value: n.toString(2), highlight: true },
        { label: 'Hexadecimal', value: '0x' + n.toString(16).toUpperCase() },
        { label: 'Octal', value: '0o' + n.toString(8) },
        { label: 'Bits', value: n.toString(2).length },
      ];
    },
    formula: 'Divide by 2 repeatedly, collect remainders',
    formulaExplanation: 'Repeatedly divide the number by 2 and record the remainder. Read remainders from bottom to top.',
    example: { input: 'Decimal: 219', output: 'Binary: 11011011' },
    faqs: [
      { question: 'How to convert decimal to binary?', answer: 'Divide the number by 2 repeatedly. Write down the remainder each time. Read the remainders from bottom to top for the binary result.' },
    ],
    relatedSlugs: ['binary-to-decimal', 'data-storage-converter'],
  },
  {
    slug: 'ip-subnet-calculator',
    title: 'IP Subnet Calculator',
    description: 'Calculate subnet mask, network address, broadcast address, and usable host range for IPv4.',
    category: 'tech',
    icon: 'Network',
    keywords: ['IP subnet calculator', 'subnet mask calculator', 'CIDR calculator'],
    fields: [
      { name: 'ip', label: 'IP Address', type: 'text', defaultValue: '192.168.1.100', placeholder: 'e.g. 192.168.1.0' },
      { name: 'cidr', label: 'CIDR (Prefix Length)', type: 'number', defaultValue: 24, min: 0, max: 32 },
    ],
    calculate: (v) => {
      const parts = String(v.ip).split('.').map(Number);
      if (parts.length !== 4 || parts.some(p => isNaN(p) || p < 0 || p > 255)) {
        return [{ label: 'Invalid IP address', value: '', highlight: true }];
      }
      const ipNum = (parts[0] << 24) + (parts[1] << 16) + (parts[2] << 8) + parts[3];
      const mask = v.cidr === 0 ? 0 : (~0 << (32 - v.cidr)) >>> 0;
      const network = (ipNum & mask) >>> 0;
      const broadcast = (network | ~mask) >>> 0;
      const toIP = (n: number) => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
      const hosts = Math.max(0, Math.pow(2, 32 - v.cidr) - 2);
      return [
        { label: 'Network Address', value: toIP(network), highlight: true },
        { label: 'Subnet Mask', value: toIP(mask) },
        { label: 'Broadcast Address', value: toIP(broadcast) },
        { label: 'First Host', value: toIP(network + 1) },
        { label: 'Last Host', value: toIP(broadcast - 1) },
        { label: 'Usable Hosts', value: hosts.toLocaleString('en-IN') },
      ];
    },
    formula: 'Network = IP AND Mask | Broadcast = Network OR NOT Mask',
    formulaExplanation: 'The subnet mask determines which bits are network vs host. AND with IP gives network address.',
    example: { input: 'IP: 192.168.1.100/24', output: 'Network: 192.168.1.0 | Hosts: 254' },
    faqs: [
      { question: 'What is a subnet mask?', answer: 'A subnet mask divides an IP address into network and host portions. /24 means 24 bits for network, 8 bits for hosts (254 usable addresses).' },
    ],
    relatedSlugs: ['binary-to-decimal', 'data-storage-converter'],
  },
  {
    slug: 'data-storage-converter',
    title: 'Data Storage Converter',
    description: 'Convert between data storage units: bytes, KB, MB, GB, TB and more.',
    category: 'tech',
    icon: 'HardDrive',
    keywords: ['data storage converter', 'MB to GB converter', 'byte converter'],
    fields: [
      { name: 'value', label: 'Value', type: 'number', defaultValue: 1, min: 0 },
      { name: 'unit', label: 'Unit', type: 'select', defaultValue: 'GB', options: [{ label: 'Bytes', value: 'B' }, { label: 'KB', value: 'KB' }, { label: 'MB', value: 'MB' }, { label: 'GB', value: 'GB' }, { label: 'TB', value: 'TB' }] },
    ],
    calculate: (v) => {
      const toBytes: Record<string, number> = { B: 1, KB: 1024, MB: 1048576, GB: 1073741824, TB: 1099511627776 };
      const bytes = v.value * (toBytes[v.unit] || 1);
      return [
        { label: 'Bytes', value: bytes.toLocaleString('en-IN'), suffix: ' B' },
        { label: 'Kilobytes', value: (bytes / 1024).toFixed(2), suffix: ' KB' },
        { label: 'Megabytes', value: (bytes / 1048576).toFixed(4), suffix: ' MB', highlight: true },
        { label: 'Gigabytes', value: (bytes / 1073741824).toFixed(6), suffix: ' GB' },
        { label: 'Terabytes', value: (bytes / 1099511627776).toFixed(8), suffix: ' TB' },
      ];
    },
    formula: '1 KB = 1024 bytes | 1 MB = 1024 KB | 1 GB = 1024 MB',
    formulaExplanation: 'Data storage uses binary (base-2) units where each level is 1024× the previous.',
    example: { input: '1 GB', output: '1,073,741,824 bytes | 1024 MB' },
    faqs: [
      { question: 'Is 1 GB = 1000 MB or 1024 MB?', answer: 'In computing (binary), 1 GB = 1024 MB. In marketing (decimal/SI), 1 GB = 1000 MB. This calculator uses binary units.' },
    ],
    relatedSlugs: ['download-time-calculator', 'binary-to-decimal'],
  },
  {
    slug: 'download-time-calculator',
    title: 'Download Time Calculator',
    description: 'Calculate how long it takes to download a file based on your internet speed.',
    category: 'tech',
    icon: 'Download',
    keywords: ['download time calculator', 'file download time', 'internet speed calculator'],
    fields: [
      { name: 'fileSize', label: 'File Size', type: 'number', defaultValue: 700, min: 0 },
      { name: 'fileSizeUnit', label: 'Size Unit', type: 'select', defaultValue: 'MB', options: [{ label: 'MB', value: 'MB' }, { label: 'GB', value: 'GB' }, { label: 'TB', value: 'TB' }] },
      { name: 'speed', label: 'Internet Speed', type: 'number', defaultValue: 50, min: 0.1 },
      { name: 'speedUnit', label: 'Speed Unit', type: 'select', defaultValue: 'Mbps', options: [{ label: 'Mbps', value: 'Mbps' }, { label: 'MBps', value: 'MBps' }, { label: 'Kbps', value: 'Kbps' }] },
    ],
    calculate: (v) => {
      const sizeInMB: Record<string, number> = { MB: 1, GB: 1024, TB: 1048576 };
      const speedInMBps: Record<string, number> = { Mbps: 1 / 8, MBps: 1, Kbps: 1 / 8192 };
      const fileMB = v.fileSize * (sizeInMB[v.fileSizeUnit] || 1);
      const speedMBps = v.speed * (speedInMBps[v.speedUnit] || 1);
      const seconds = fileMB / speedMBps;
      const h = Math.floor(seconds / 3600);
      const m = Math.floor((seconds % 3600) / 60);
      const s = Math.round(seconds % 60);
      return [
        { label: 'Download Time', value: h > 0 ? `${h}h ${m}m ${s}s` : m > 0 ? `${m}m ${s}s` : `${s} seconds`, highlight: true },
        { label: 'Total Seconds', value: Math.round(seconds).toLocaleString('en-IN') },
        { label: 'Effective Speed', value: speedMBps.toFixed(2), suffix: ' MB/s' },
      ];
    },
    formula: 'Time = File Size / Download Speed',
    formulaExplanation: 'Divide file size by download speed (in same units). Note: 1 Mbps = 0.125 MBps (megabits vs megabytes).',
    example: { input: 'File: 700 MB | Speed: 50 Mbps', output: 'Time: ~1m 52s' },
    faqs: [
      { question: 'What is the difference between Mbps and MBps?', answer: 'Mbps = Megabits per second (used by ISPs). MBps = Megabytes per second (actual download speed). 1 MBps = 8 Mbps.' },
    ],
    relatedSlugs: ['data-storage-converter', 'ip-subnet-calculator'],
  },
];
