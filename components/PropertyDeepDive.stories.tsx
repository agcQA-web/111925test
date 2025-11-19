import type { Meta, StoryObj } from '@storybook/react';
import PropertyDeepDive from './PropertyDeepDive';

const meta = {
  title: 'Components/PropertyDeepDive',
  component: PropertyDeepDive,
  parameters: {
    layout: 'fullscreen',
  },
  argTypes: {
    property: {
      description: 'Property data object containing all property information',
      control: { type: 'object' },
    },
    onClose: {
      description: 'Callback function when close button is pressed',
      action: 'onClose',
    },
    onBookPress: {
      description: 'Callback function when reserve/book button is pressed',
      action: 'onBookPress',
    },
  },
} satisfies Meta<typeof PropertyDeepDive>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    property: {
      id: '1',
      title: 'Luxury Beachfront Villa',
      location: 'Malibu, California',
      pricePerNight: 450,
      rating: 4.9,
      reviewCount: 128,
      images: [
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
        'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&q=80',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80',
      ],
      isFavorite: false,
      category: 'Beachfront',
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows the default state of the property deep dive component with a luxury beachfront property',
      },
    },
  },
};

export const FavoritedProperty: Story = {
  args: {
    property: {
      id: '2',
      title: 'Cozy Mountain Cabin Retreat',
      location: 'Aspen, Colorado',
      pricePerNight: 320,
      rating: 4.89,
      reviewCount: 94,
      images: [
        'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80',
        'https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&q=80',
        'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=800&q=80',
      ],
      isFavorite: true,
      category: 'Cabins',
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows the component with a property that is already favorited, demonstrating the filled heart state',
      },
    },
  },
};

export const HighEndProperty: Story = {
  args: {
    property: {
      id: '6',
      title: 'Cliffside Villa with Amazing Views',
      location: 'Santorini, Greece',
      pricePerNight: 680,
      rating: 4.99,
      reviewCount: 312,
      images: [
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
        'https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=800&q=80',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
      ],
      isFavorite: false,
      category: 'Amazing Views',
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Demonstrates the component with a high-end property featuring premium pricing and excellent ratings',
      },
    },
  },
};

export const BudgetProperty: Story = {
  args: {
    property: {
      id: '8',
      title: 'Secluded Forest Cabin',
      location: 'Portland, Oregon',
      pricePerNight: 195,
      rating: 4.86,
      reviewCount: 76,
      images: [
        'https://images.unsplash.com/photo-1464146072230-91cabc968266?w=800&q=80',
        'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&q=80',
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80',
      ],
      isFavorite: false,
      category: 'Cabins',
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Shows the component with a more affordable property option, demonstrating price range flexibility',
      },
    },
  },
};
