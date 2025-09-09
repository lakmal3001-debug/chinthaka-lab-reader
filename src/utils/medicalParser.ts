import { LabResult } from '../types/medicalTypes';

export const parseLabResults = (text: string): LabResult[] => {
  const results: LabResult[] = [];
  const lines = text.split('\n');
  
  lines.forEach(line => {
    // Pattern to match: Test Name: Value Unit (Reference Range)
    const labPattern = /^([^:]+):\s*([0-9.,]+)\s*([a-zA-Z/%μ]+)?\s*\(Normal:\s*([^)]+)\)/i;
    const match = line.trim().match(labPattern);
    
    if (match) {
      const [, name, valueStr, unit, referenceRange] = match;
      const value = parseFloat(valueStr.replace(/,/g, ''));
      
      const result: LabResult = {
        id: Math.random().toString(36).substr(2, 9),
        name: name.trim(),
        value: isNaN(value) ? valueStr : value,
        unit: unit || '',
        referenceRange: referenceRange.trim(),
        status: determineStatus(value, referenceRange)
      };
      
      results.push(result);
    }
  });
  
  return results;
};

const determineStatus = (value: number, referenceRange: string): 'Normal' | 'High' | 'Low' | 'Unknown' => {
  if (isNaN(value)) return 'Unknown';
  
  // Parse reference range patterns like "70-100", "<200", ">40"
  const rangeMatch = referenceRange.match(/(\d+\.?\d*)-(\d+\.?\d*)/);
  const lessThanMatch = referenceRange.match(/<(\d+\.?\d*)/);
  const greaterThanMatch = referenceRange.match(/>(\d+\.?\d*)/);
  
  if (rangeMatch) {
    const [, minStr, maxStr] = rangeMatch;
    const min = parseFloat(minStr);
    const max = parseFloat(maxStr);
    
    if (value < min) return 'Low';
    if (value > max) return 'High';
    return 'Normal';
  } else if (lessThanMatch) {
    const threshold = parseFloat(lessThanMatch[1]);
    return value <= threshold ? 'Normal' : 'High';
  } else if (greaterThanMatch) {
    const threshold = parseFloat(greaterThanMatch[1]);
    return value >= threshold ? 'Normal' : 'Low';
  }
  
  return 'Unknown';
};

export const extractImpressions = (text: string): string[] => {
  const impressions: string[] = [];
  const lines = text.split('\n');
  
  let inImpressionSection = false;
  let currentImpression = '';
  
  lines.forEach(line => {
    const trimmedLine = line.trim();
    
    if (trimmedLine.match(/^(IMPRESSION|CONCLUSION|SUMMARY):/i)) {
      if (currentImpression) {
        impressions.push(currentImpression.trim());
      }
      inImpressionSection = true;
      currentImpression = trimmedLine.replace(/^(IMPRESSION|CONCLUSION|SUMMARY):\s*/i, '');
    } else if (inImpressionSection && trimmedLine) {
      if (trimmedLine.match(/^[A-Z\s]+:/) && !trimmedLine.match(/^(IMPRESSION|CONCLUSION|SUMMARY):/i)) {
        if (currentImpression) {
          impressions.push(currentImpression.trim());
        }
        inImpressionSection = false;
        currentImpression = '';
      } else {
        currentImpression += ' ' + trimmedLine;
      }
    }
  });
  
  if (currentImpression) {
    impressions.push(currentImpression.trim());
  }
  
  return impressions.filter(imp => imp.length > 0);
};

export const generatePatientSummary = (results: LabResult[], impressions: string[]): string => {
  const abnormalResults = results.filter(r => r.status !== 'Normal' && r.status !== 'Unknown');
  
  let summary = 'Your test results have been analyzed. ';
  
  if (abnormalResults.length === 0) {
    summary += 'All measured values appear to be within normal ranges, which is good news. ';
  } else {
    summary += `${abnormalResults.length} result(s) are outside the typical range: `;
    
    abnormalResults.forEach((result, index) => {
      const status = result.status === 'High' ? 'higher than normal' : 'lower than normal';
      summary += `${result.name} is ${status}`;
      if (index < abnormalResults.length - 1) summary += ', ';
      else summary += '. ';
    });
  }
  
  if (impressions.length > 0) {
    summary += 'The healthcare provider has noted: ' + impressions.join(' ');
  }
  
  summary += ' Please discuss these results with your healthcare provider for proper interpretation and next steps.';
  
  return summary;
};

export const generateClinicianSummary = (results: LabResult[], impressions: string[]): string => {
  const abnormalResults = results.filter(r => r.status !== 'Normal' && r.status !== 'Unknown');
  
  let summary = `Lab review: ${results.length} parameters analyzed. `;
  
  if (abnormalResults.length > 0) {
    summary += `${abnormalResults.length} abnormal: `;
    summary += abnormalResults.map(r => `${r.name} ${r.value}${r.unit} (${r.status})`).join(', ');
    summary += '. ';
  } else {
    summary += 'All values WNL. ';
  }
  
  if (impressions.length > 0) {
    summary += 'Impressions: ' + impressions.join('; ');
  }
  
  return summary;
};