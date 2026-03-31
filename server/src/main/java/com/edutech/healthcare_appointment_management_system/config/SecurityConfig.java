package com.edutech.healthcare_appointment_management_system.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.builders.AuthenticationManagerBuilder;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configuration.WebSecurityConfigurerAdapter;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import com.edutech.healthcare_appointment_management_system.jwt.JwtRequestFilter;

@Configuration
@EnableWebSecurity
public class SecurityConfig extends WebSecurityConfigurerAdapter {

    @Autowired
    private UserDetailsService userDetailsService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtRequestFilter jwtRequestFilter;

    @Override
    protected void configure(AuthenticationManagerBuilder auth) throws Exception {
        auth.userDetailsService(userDetailsService).passwordEncoder(passwordEncoder);
    }

    @Override
    protected void configure(HttpSecurity http) throws Exception {
        http
            .csrf().disable()
            .cors().and()
            .sessionManagement().sessionCreationPolicy(SessionCreationPolicy.STATELESS)
            .and()
            .authorizeRequests()
                // Public endpoints (register & login)
                .antMatchers(HttpMethod.POST, "/api/patient/register").permitAll()
                .antMatchers(HttpMethod.POST, "/api/doctors/register").permitAll()
                .antMatchers(HttpMethod.POST, "/api/receptionist/register").permitAll()
                .antMatchers(HttpMethod.POST, "/api/user/login").permitAll()
                // Patient APIs - accessible only by PATIENT role
                .antMatchers("/api/patient/doctors").hasAuthority("PATIENT")
                .antMatchers("/api/patient/appointment").hasAuthority("PATIENT")
                .antMatchers("/api/patient/appointments").hasAuthority("PATIENT")
                .antMatchers("/api/patient/medicalrecords").hasAuthority("PATIENT")
                // Doctor APIs - accessible only by DOCTOR role
                .antMatchers("/api/doctor/appointments").hasAuthority("DOCTOR")
                .antMatchers("/api/doctor/availability").hasAuthority("DOCTOR")
                // Receptionist APIs - accessible only by RECEPTIONIST role
                .antMatchers("/api/receptionist/appointments").hasAuthority("RECEPTIONIST")
                .antMatchers("/api/receptionist/appointment").hasAuthority("RECEPTIONIST")
                .antMatchers("/api/receptionist/appointment-reschedule/**").hasAuthority("RECEPTIONIST")
                .anyRequest().authenticated()
            .and()
            .addFilterBefore(jwtRequestFilter, UsernamePasswordAuthenticationFilter.class);
    }

    @Bean
    @Override
    public AuthenticationManager authenticationManagerBean() throws Exception {
        return super.authenticationManagerBean();
    }
}