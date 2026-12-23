import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { StoreFinder } from '@/components/store-finder';
describe('StoreFinder', () => {
  it('shows both fictional sample stores initially', () => { render(<StoreFinder/>); expect(screen.getByText('Demo Market A')).toBeInTheDocument(); expect(screen.getByText('Demo Market B')).toBeInTheDocument(); });
  it('filters by store name', () => { render(<StoreFinder/>); fireEvent.change(screen.getByLabelText('Search stores by name or area'), { target: { value: 'Market A' } }); expect(screen.getByText('Demo Market A')).toBeInTheDocument(); expect(screen.queryByText('Demo Market B')).not.toBeInTheDocument(); });
  it('filters by area', () => { render(<StoreFinder/>); fireEvent.change(screen.getByLabelText('Filter by area'), { target: { value: 'Sample Area B' } }); expect(screen.getByText('Demo Market B')).toBeInTheDocument(); expect(screen.queryByText('Demo Market A')).not.toBeInTheDocument(); });
  it('shows an empty state and can reset filters', () => { render(<StoreFinder/>); fireEvent.change(screen.getByLabelText('Search stores by name or area'), { target: { value: 'Nowhere' } }); expect(screen.getByText('No sample stores found')).toBeInTheDocument(); fireEvent.click(screen.getByRole('button', { name: 'Clear search' })); expect(screen.getByText('Demo Market A')).toBeInTheDocument(); });
});
