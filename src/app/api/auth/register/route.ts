import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { signToken } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password } = body;

    if (!email || !password || !name) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: 'User already exists' }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
      },
    });

    const token = signToken({ userId: user.id, role: user.role });

    // Send a welcome / confirmation email
    import('@/lib/email').then(({ sendEmail }) => {
      sendEmail({
        to: user.email,
        subject: "¡Bienvenido a L'Essence!",
        html: `
          <div style="font-family: sans-serif; max-w: 600px; margin: 0 auto; background-color: #0f172a; color: #f8fafc; padding: 40px; border-radius: 8px;">
            <h1 style="color: #fbbf24; text-align: center; text-transform: uppercase; letter-spacing: 4px;">L'Essence</h1>
            <p style="font-size: 16px; margin-top: 30px;">Hola <strong>${user.name}</strong>,</p>
            <p style="font-size: 16px; line-height: 1.6;">Nos complace darte la bienvenida a <strong>L'Essence</strong>. Tu cuenta ha sido creada exitosamente y ahora eres miembro verificado de nuestra colección de fragancias exclusivas.</p>
            <p style="font-size: 16px; line-height: 1.6;">Prepárate para descubrir la esencia del lujo absoluto.</p>
            <br/>
            <a href="http://localhost:3000/catalog" style="display: inline-block; background-color: #d97706; color: white; padding: 12px 24px; text-decoration: none; border-radius: 4px; font-weight: bold; text-transform: uppercase;">Explorar Colección</a>
            <br/><br/>
            <p style="font-size: 14px; color: #94a3b8; border-top: 1px solid #334155; padding-top: 20px;">Atentamente,<br/>El equipo de L'Essence</p>
          </div>
        `
      });
    });

    return NextResponse.json({ 
      user: { id: user.id, name: user.name, email: user.email, role: user.role }, 
      token 
    });
  } catch (error: any) {
    console.error('Registration error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
