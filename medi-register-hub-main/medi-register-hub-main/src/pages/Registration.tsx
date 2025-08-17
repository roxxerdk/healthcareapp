import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Users, Chrome } from 'lucide-react';
import heroImage from '@/assets/healthcare-hero.jpg';

const Registration = () => {
  const [selectedRole, setSelectedRole] = useState<'doctor' | 'patient' | null>(null);
  const navigate = useNavigate();

  const handleRoleSelection = (role: 'doctor' | 'patient') => {
    setSelectedRole(role);
    // Navigate to details page with role
    setTimeout(() => {
      navigate('/details', { state: { role } });
    }, 300);
  };

  const handleGoogleSignup = () => {
    // Placeholder for Google signup integration
    console.log('Google signup clicked');
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Hero Section */}
      <div className="relative h-64 bg-gradient-medical overflow-hidden">
        <img 
          src={heroImage} 
          alt="Healthcare professionals" 
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="relative z-10 flex items-center justify-center h-full text-center">
          <div>
            <h1 className="text-4xl font-bold text-primary-foreground mb-2">
              HealthCare Connect
            </h1>
            <p className="text-xl text-primary-foreground/90">
              Your Digital Health Management Platform
            </p>
          </div>
        </div>
      </div>

      {/* Registration Content */}
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Join Our Healthcare Community
          </h2>
          <p className="text-lg text-muted-foreground">
            Choose your role to get started with personalized healthcare management
          </p>
        </div>

        {/* Role Selection Cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card 
            className={`cursor-pointer transition-all duration-300 hover:shadow-elevated ${
              selectedRole === 'doctor' ? 'ring-2 ring-primary shadow-elevated' : 'hover:shadow-card'
            }`}
            onClick={() => handleRoleSelection('doctor')}
          >
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 bg-gradient-medical rounded-full flex items-center justify-center mb-4">
                <User className="w-8 h-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl text-foreground">Register as Doctor</CardTitle>
              <CardDescription className="text-base">
                Manage patients, appointments, and medical records
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Patient management system</li>
                <li>• Appointment scheduling</li>
                <li>• Medical record access</li>
                <li>• Prescription management</li>
              </ul>
            </CardContent>
          </Card>

          <Card 
            className={`cursor-pointer transition-all duration-300 hover:shadow-elevated ${
              selectedRole === 'patient' ? 'ring-2 ring-primary shadow-elevated' : 'hover:shadow-card'
            }`}
            onClick={() => handleRoleSelection('patient')}
          >
            <CardHeader className="text-center pb-4">
              <div className="mx-auto w-16 h-16 bg-gradient-accent rounded-full flex items-center justify-center mb-4">
                <Users className="w-8 h-8 text-accent-foreground" />
              </div>
              <CardTitle className="text-2xl text-foreground">Register as Patient</CardTitle>
              <CardDescription className="text-base">
                Access your health records and connect with doctors
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Personal health records</li>
                <li>• Doctor appointments</li>
                <li>• Medical history tracking</li>
                <li>• Prescription reminders</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Alternative Registration Options */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center space-x-4">
            <div className="h-px bg-border flex-1"></div>
            <span className="text-sm text-muted-foreground px-4">Or continue with</span>
            <div className="h-px bg-border flex-1"></div>
          </div>

          <Button 
            variant="outline" 
            size="lg" 
            onClick={handleGoogleSignup}
            className="w-full max-w-md"
          >
            <Chrome className="w-5 h-5 mr-3" />
            Continue with Google
          </Button>
        </div>

        {/* Login Link */}
        <div className="text-center mt-8">
          <p className="text-muted-foreground">
            Already have an account?{' '}
            <button 
              onClick={() => navigate('/login')}
              className="text-primary hover:text-primary-light font-medium underline-offset-4 hover:underline transition-smooth"
            >
              Sign in here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Registration;