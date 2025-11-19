import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

interface MenuItemProps {
  label?: string;
  description?: string;
  shortcut?: string;
  icon?: string;
  onPress?: () => void;
}

interface MenuSectionProps {
  items?: MenuItemProps[];
}

interface MenuProps {
  heading?: string;
  subheading?: string;
  sections?: MenuSectionProps[];
  className?: string;
}

const MenuItem = ({ 
  label = "Menu Label", 
  description = "Menu description.", 
  shortcut = "⇧A",
  icon = "https://storage.googleapis.com/tempo-image-previews/figma-exports%2Fuser_30sl6iXUmgvVntCyu4XrqniGjpD-1763573584485-node-I1%3A114%3B83%3A33578%3B9762%3A746-1763573583029.png",
  onPress 
}: MenuItemProps) => (
  <TouchableOpacity 
    className="px-4 py-3 rounded-lg flex-row items-start gap-3"
    onPress={onPress}
    activeOpacity={0.7}
  >
    <View className="w-5 h-5 justify-center items-center">
      <img src={icon} alt="" className="w-5 h-5" />
    </View>
    <View className="flex-1 gap-1">
      <View className="flex-row justify-between items-center">
        <Text className="font-inter text-base text-[#0C0C0D] leading-[22.4px]">{label}</Text>
        <View className="h-4 rounded-lg flex-row justify-end items-center">
          <Text className="font-inter text-base text-[#737373] leading-4">{shortcut}</Text>
        </View>
      </View>
      <Text className="font-inter text-sm text-[#737373] leading-[19.6px]">{description}</Text>
    </View>
  </TouchableOpacity>
);

const MenuSeparator = () => (
  <View className="px-4 py-2 rounded-lg flex-col justify-center items-center">
    <View className="self-stretch h-[1px] bg-[#D9D9D9]" />
  </View>
);

const MenuSection = ({ items = [] }: MenuSectionProps) => (
  <View className="rounded-lg">
    {items.map((item, index) => (
      <MenuItem key={index} {...item} />
    ))}
  </View>
);

export default function Menu({
  heading = "Heading",
  subheading = "Heading",
  sections = [
    {
      items: [
        { 
          label: "Menu Label", 
          description: "Menu description.", 
          shortcut: "⇧A",
          icon: "https://storage.googleapis.com/tempo-image-previews/figma-exports%2Fuser_30sl6iXUmgvVntCyu4XrqniGjpD-1763573584485-node-I1%3A114%3B83%3A33578%3B9762%3A746-1763573583029.png"
        },
        { 
          label: "Menu Label", 
          description: "Menu description.", 
          shortcut: "⇧A",
          icon: "https://storage.googleapis.com/tempo-image-previews/figma-exports%2Fuser_30sl6iXUmgvVntCyu4XrqniGjpD-1763573584611-node-I1%3A114%3B83%3A33579%3B9762%3A746-1763573583030.png"
        },
        { 
          label: "Menu Label", 
          description: "Menu description.", 
          shortcut: "⇧A",
          icon: "https://storage.googleapis.com/tempo-image-previews/figma-exports%2Fuser_30sl6iXUmgvVntCyu4XrqniGjpD-1763573584528-node-I1%3A114%3B83%3A33580%3B9762%3A746-1763573583030.png"
        },
      ]
    },
    {
      items: [
        { 
          label: "Menu Label", 
          description: "Menu description.", 
          shortcut: "⇧A",
          icon: "https://storage.googleapis.com/tempo-image-previews/figma-exports%2Fuser_30sl6iXUmgvVntCyu4XrqniGjpD-1763573584481-node-I1%3A114%3B9762%3A726%3B9762%3A746-1763573583030.png"
        },
        { 
          label: "Menu Label", 
          description: "Menu description.", 
          shortcut: "⇧A",
          icon: "https://storage.googleapis.com/tempo-image-previews/figma-exports%2Fuser_30sl6iXUmgvVntCyu4XrqniGjpD-1763573584529-node-I1%3A114%3B9762%3A727%3B9762%3A746-1763573583030.png"
        },
      ]
    }
  ],
  className = ""
}: MenuProps) {
  return (
    <View 
      className={`w-[301px] bg-white rounded-lg border border-[#D9D9D9] ${className}`}
      style={{
        shadowColor: '#0C0C0D',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 3,
      }}
    >
      {/* Menu Header */}
      <View className="px-4 pt-2 pb-1">
        <Text className="font-inter text-sm text-[#737373] leading-[19.6px]">{heading}</Text>
        <Text className="font-inter font-semibold text-base text-[#0C0C0D] leading-[22.4px]">{subheading}</Text>
      </View>

      <MenuSeparator />

      {/* Menu Sections */}
      {sections.map((section, index) => (
        <React.Fragment key={index}>
          <MenuSection {...section} />
          {index < sections.length - 1 && <MenuSeparator />}
        </React.Fragment>
      ))}
    </View>
  );
}
