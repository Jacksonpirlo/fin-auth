import { NextRequest, NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { User } from '@/database/models/User';

export async function POST(request: NextRequest) {
  try {
    // Connect to database
    await connectDB();

    // Get data from body
    const { email, password } = await request.json();

    // Validations
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email y contraseña son obligatorios'},
        { status: 400 }
      );
    }

    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { error: 'Credenciales inválidas' },
        { status: 401 }
      );
    }

    // Verify password (direct comparison, without encryption)
    if (user.password !== password) {
      return NextResponse.json(
        { error: user },
        { status: 401 }
      );
    }

    // Return user data (without password)
    return NextResponse.json(
      {
        message: 'Login exitoso',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          redirectTo: "https://fin-dashboard-kappa.vercel.app/"
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error en login:', error);
    return NextResponse.json(
      { error: 'Error al iniciar sesión' },
      { status: 500 }
    );
  }
}