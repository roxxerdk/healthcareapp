import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { QrCode, Plus, User, Calendar, MapPin, Phone, Mail, Droplets } from 'lucide-react';
import QRCode from 'qrcode';

interface UserData {
  name: string;
  phoneNo: string;
  email: string;
  age: string;
  gender: string;
  bloodGroup: string;
  address: string;
  pincode: string;
  role: string;
  userId: string;
  registrationDate: string;
}

const UserProfile = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [qrCodeUrl, setQrCodeUrl] = useState<string>('');

  useEffect(() => {
    // Get user data from location state or localStorage
    let user = location.state?.userData;
    if (!user) {
      const storedUser = localStorage.getItem('currentUser');
      if (storedUser) {
        user = JSON.parse(storedUser);
      }
    }

    if (user) {
      setUserData(user);
      generateQRCode(user.userId);
    } else {
      // Redirect to registration if no user data found
      navigate('/register');
    }
  }, [location.state, navigate]);

  const generateQRCode = async (userId: string) => {
    try {
      const qrData = `HC-${userId}-${new Date().getTime()}`;
      const qrCodeDataUrl = await QRCode.toDataURL(qrData, {
        width: 200,
        margin: 2,
        color: {
          dark: '#1e40af', // Primary blue
          light: '#ffffff'
        }
      });
      setQrCodeUrl(qrCodeDataUrl);
    } catch (error) {
      console.error('Error generating QR code:', error);
    }
  };

  const handleAddRecords = () => {
    console.log('Add records clicked');
    // Navigate to add records page (to be implemented)
  };

  if (!userData) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome to HealthCare Connect
          </h1>
          <p className="text-lg text-muted-foreground">
            Your digital health profile is ready!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Information */}
          <div className="lg:col-span-2 space-y-6">
            {/* User Details Card */}
            <Card className="shadow-card">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-gradient-medical rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <CardTitle className="text-xl">{userData.name}</CardTitle>
                      <Badge variant="secondary" className="capitalize">
                        {userData.role}
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Member since</p>
                    <p className="text-sm font-medium">
                      {new Date(userData.registrationDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-4 h-4 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Phone</p>
                      <p className="font-medium">{userData.phoneNo}</p>
                    </div>
                  </div>

                  {userData.email && (
                    <div className="flex items-center space-x-3">
                      <Mail className="w-4 h-4 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p className="font-medium">{userData.email}</p>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center space-x-3">
                    <Calendar className="w-4 h-4 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Age & Gender</p>
                      <p className="font-medium">{userData.age} years, {userData.gender}</p>
                    </div>
                  </div>

                  {userData.bloodGroup && (
                    <div className="flex items-center space-x-3">
                      <Droplets className="w-4 h-4 text-destructive" />
                      <div>
                        <p className="text-sm text-muted-foreground">Blood Group</p>
                        <p className="font-medium">{userData.bloodGroup}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-start space-x-3 pt-2">
                  <MapPin className="w-4 h-4 text-primary mt-1" />
                  <div>
                    <p className="text-sm text-muted-foreground">Address</p>
                    <p className="font-medium">{userData.address}</p>
                    <p className="text-sm text-muted-foreground">PIN: {userData.pincode}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Additional Information */}
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="text-lg">Profile Status</CardTitle>
                <CardDescription>
                  Your profile is complete and verified
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 bg-success/10 rounded-lg border border-success/20">
                  <div>
                    <p className="font-medium text-success-foreground">Profile Complete</p>
                    <p className="text-sm text-success/80">All required information provided</p>
                  </div>
                  <Badge variant="secondary" className="bg-success text-success-foreground">
                    Verified
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* QR Code and Actions */}
          <div className="space-y-6">
            {/* Unique ID Card */}
            <Card className="shadow-card">
              <CardHeader className="text-center">
                <CardTitle className="text-lg">Your Unique ID</CardTitle>
                <CardDescription>
                  Use this ID for all healthcare services
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-2xl font-bold text-primary font-mono">
                    {userData.userId}
                  </p>
                </div>
                
                {/* QR Code */}
                <div className="flex flex-col items-center space-y-2">
                  <QrCode className="w-5 h-5 text-primary" />
                  <p className="text-sm font-medium">QR Code</p>
                  {qrCodeUrl ? (
                    <div className="p-4 bg-white rounded-lg border">
                      <img 
                        src={qrCodeUrl} 
                        alt="User QR Code" 
                        className="w-32 h-32"
                      />
                    </div>
                  ) : (
                    <div className="w-32 h-32 bg-muted rounded-lg flex items-center justify-center">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground text-center">
                    Scan this QR code for quick access to your profile
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Add Records Button */}
            <Card className="shadow-card">
              <CardContent className="pt-6">
                <Button 
                  onClick={handleAddRecords}
                  variant="medical"
                  size="lg"
                  className="w-full"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Records
                </Button>
                <p className="text-xs text-muted-foreground text-center mt-2">
                  Add medical records, prescriptions, and test results
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;