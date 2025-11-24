'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Zap, Shield, Smartphone, BarChart3, Users, Clock } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  sectionTitle: 'Powerful Features Built for You',
  sectionSubtitle: 'Everything you need to succeed, all in one comprehensive platform',
  ctaText: 'Get Started Today',
  ctaHref: '/signup',
  features: [
    {
      id: '1',
      icon: 'Zap',
      title: 'Lightning Fast Performance',
      description:
        'Experience blazing-fast speeds with our optimized infrastructure and cutting-edge technology stack.',
      badge: 'Performance',
    },
    {
      id: '2',
      icon: 'Shield',
      title: 'Enterprise Security',
      description:
        'Bank-level security with end-to-end encryption, multi-factor authentication, and compliance standards.',
      badge: 'Security',
    },
    {
      id: '3',
      icon: 'Smartphone',
      title: 'Mobile-First Design',
      description:
        'Seamlessly access your workspace from any device with our responsive, mobile-optimized interface.',
      badge: 'Mobile',
    },
    {
      id: '4',
      icon: 'BarChart3',
      title: 'Advanced Analytics',
      description:
        'Gain deep insights with real-time analytics, custom dashboards, and intelligent reporting tools.',
      badge: 'Analytics',
    },
    {
      id: '5',
      icon: 'Users',
      title: 'Team Collaboration',
      description:
        'Work together effortlessly with real-time collaboration, shared workspaces, and team management.',
      badge: 'Collaboration',
    },
    {
      id: '6',
      icon: 'Clock',
      title: '24/7 Support',
      description:
        'Get help whenever you need it with our round-the-clock customer support and extensive documentation.',
      badge: 'Support',
    },
  ],
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const getIcon = (iconName: string) => {
    const icons = {
      Zap,
      Shield,
      Smartphone,
      BarChart3,
      Users,
      Clock,
    };
    const IconComponent = icons[iconName as keyof typeof icons] || Zap;
    return <IconComponent className="h-8 w-8" />;
  };

  const handleCTAClick = () => {
    navigate(config.ctaHref);
  };

  return (
    <section id="features" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="sectionTitle">{config.sectionTitle}</span>
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            <span data-editable="sectionSubtitle">{config.sectionSubtitle}</span>
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
          {config.features.map((feature, idx) => (
            <Card
              key={feature.id}
              className="bg-card text-card-foreground border-border hover:bg-accent/5 transition-all duration-300 group"
            >
              <CardContent className="p-8">
                {/* Icon & Badge */}
                <div className="flex items-center justify-between mb-6">
                  <div className="bg-primary/10 text-primary p-3 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                    {getIcon(feature.icon)}
                  </div>
                  <Badge variant="secondary" className="bg-secondary text-secondary-foreground">
                    <span data-editable={`features[${idx}].badge`}>{feature.badge}</span>
                  </Badge>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold mb-4">
                  <span data-editable={`features[${idx}].title`}>{feature.title}</span>
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  <span data-editable={`features[${idx}].description`}>{feature.description}</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 rounded-2xl p-8 sm:p-12">
            <h3 className="text-2xl sm:text-3xl font-bold mb-4">
              Ready to experience these features?
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied users who have transformed their workflow with our
              platform.
            </p>
            <Button
              size="lg"
              onClick={handleCTAClick}
              data-editable-href="ctaHref"
              data-href={config.ctaHref}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg"
            >
              <span data-editable="ctaText">{config.ctaText}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
