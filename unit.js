#!/usr/bin/env node

// unit - Unit converter
// Usage: unit <value> <from> <to>

const args = process.argv.slice(2);

if (!args[0] || args.includes('--help')) {
  console.log(`unit 📏 - Unit converter

Usage: unit <value> <from> <to>

Conversions:
  km mi       # kilometers to miles
  mi km       # miles to kilometers
  kg lb       # kilograms to pounds
  lb kg       # pounds to kilograms
  c f         # Celsius to Fahrenheit
  f c         # Fahrenheit to Celsius
  m ft        # meters to feet
  g oz        # grams to ounces

Examples:
  unit 10 km mi
  unit 100 c f
`);
  process.exit(0);
}

const val = parseFloat(args[0]);
const from = args[1]?.toLowerCase();
const to = args[2]?.toLowerCase();

if (isNaN(val) || !from || !to) {
  console.log('Usage: unit <value> <from> <to>');
  process.exit(1);
}

const conversions = {
  'km-mi': (v) => v * 0.621371,
  'mi-km': (v) => v * 1.60934,
  'kg-lb': (v) => v * 2.20462,
  'lb-kg': (v) => v * 0.453592,
  'c-f': (v) => (v * 9/5) + 32,
  'f-c': (v) => (v - 32) * 5/9,
  'm-ft': (v) => v * 3.28084,
  'ft-m': (v) => v * 0.3048,
  'g-oz': (v) => v * 0.035274,
  'oz-g': (v) => v * 28.3495,
};

const key = `${from}-${to}`;
const fn = conversions[key];

if (!fn) {
  console.log(`Conversion not supported: ${from} → ${to}`);
  console.log('Try: km-mi, kg-lb, c-f, m-ft, g-oz');
  process.exit(1);
}

const result = fn(val);
console.log(`\n📏 ${val} ${from} = ${result.toFixed(4)} ${to}\n`);