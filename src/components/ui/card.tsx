import * as React from "react"

const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const baseClasses = "rounded-lg border bg-white text-gray-950 shadow-sm";
  const combinedClasses = `${baseClasses} ${className || ''}`.trim();
  
  return (
    <div
      ref={ref}
      className={combinedClasses}
      {...props}
    />
  )
})
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const baseClasses = "flex flex-col space-y-1.5 p-6";
  const combinedClasses = `${baseClasses} ${className || ''}`.trim();
  
  return (
    <div
      ref={ref}
      className={combinedClasses}
      {...props}
    />
  )
})
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => {
  const baseClasses = "text-2xl font-semibold leading-none tracking-tight";
  const combinedClasses = `${baseClasses} ${className || ''}`.trim();
  
  return (
    <h3
      ref={ref}
      className={combinedClasses}
      {...props}
    />
  )
})
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => {
  const baseClasses = "text-sm text-gray-500";
  const combinedClasses = `${baseClasses} ${className || ''}`.trim();
  
  return (
    <p
      ref={ref}
      className={combinedClasses}
      {...props}
    />
  )
})
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const baseClasses = "p-6 pt-0";
  const combinedClasses = `${baseClasses} ${className || ''}`.trim();
  
  return (
    <div 
      ref={ref} 
      className={combinedClasses} 
      {...props} 
    />
  )
})
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const baseClasses = "flex items-center p-6 pt-0";
  const combinedClasses = `${baseClasses} ${className || ''}`.trim();
  
  return (
    <div
      ref={ref}
      className={combinedClasses}
      {...props}
    />
  )
})
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }