'use client'
import Image from 'next/image';
import { robotoCondensed } from '@/app/fonts'

// Tailwind class objects
const container = 'w-full flex flex-col items-center';
const innerContainer = 'flex flex-col px-4 lg:px-20 text-lg container';
const header = 'flex flex-col w-full mt-4 mb-4 lg:mt-16 lg:mb-16';
const mainTitle = `text-6xl font-bold mb-2 uppercase ${robotoCondensed.className}`;
const section = 'flex flex-col lg:flex-row lg:items-start w-full mb-8 lg:mb-16';
const sectionReverse = 'flex flex-col lg:flex-row-reverse lg:items-start w-full mb-8 lg:mb-16';
const halfImage = 'mb-4 rounded-lg w-[100%] lg:max-w-[50%] object-contain aspect-auto';
const halfImageLeft = `${halfImage} lg:mr-8`;
const halfImageRight = `${halfImage} lg:ml-8`;
const fullImage = 'mb-4 rounded-lg w-full object-contain aspect-auto';
const sectionTitle = `text-4xl font-bold mb-2 uppercase ${robotoCondensed.className}`;
const paragraph = 'md:text-base lg:text-xl mb-4';

const halfSizes = '(max-width: 1024px) 100vw, 50vw';
const fullSizes = '(max-width: 1536px) 100vw, 1376px';

export default function PropertyFinanceManager() {
    return (
        <div className={container}>
            <div className={innerContainer}>
                <header className={header}>
                    <h2 className={mainTitle}>Property &amp; Finance Manager</h2>
                    <p>
                        <span className="me-4"><b>Role</b>: Designer &amp; Developer</span>
                        <b>Toolkit</b>: Electron, Node.js, SQLite, Claude API, Chart.js, Web Awesome
                    </p>
                </header>

                <section className={section}>
                    <Image
                        className={halfImageLeft}
                        src='/images/property-finance/pfm-dashboard@2x.webp'
                        alt='Dashboard showing spending by category and recent transactions'
                        sizes={halfSizes}
                        width={1480}
                        height={540}
                    />
                    <article>
                        <h2 className={sectionTitle}>Overview</h2>
                        <p className={paragraph}>
                            A desktop app for managing personal finances alongside a rental property. Personal and rental expenses
                            used to live in the same bank statements and spreadsheets, which made budgeting hard and tax season harder.
                        </p>
                        <p className={paragraph}>
                            The app imports bank statements, sorts every transaction into personal or rental categories, flags
                            what&apos;s tax deductible, and turns it into budgets, profit &amp; loss, and a monthly owner report.
                        </p>
                    </article>
                </section>

                <section className={sectionReverse}>
                    <Image
                        className={halfImageRight}
                        src='/images/property-finance/pfm-expenses@2x.webp'
                        alt='Expense list with AI-assigned categories and confidence'
                        sizes={halfSizes}
                        width={1480}
                        height={812}
                    />
                    <article>
                        <h2 className={sectionTitle}>AI Categorization, Privacy First</h2>
                        <p className={paragraph}>
                            Drop in a PDF or CSV statement and each transaction is categorized by the Claude API. Before anything
                            leaves the computer, descriptions are sanitized: names, account numbers, and other personal details are
                            stripped, so only a merchant description and an amount are sent.
                        </p>
                        <p className={paragraph}>
                            Correcting a category offers to create a vendor rule, so that merchant is categorized locally from then on
                            and never sent to the API again.
                        </p>
                    </article>
                </section>

                <section className='flex flex-col w-full mb-8 lg:mb-16'>
                    <h2 className={sectionTitle}>Profit &amp; Loss</h2>
                    <p className={paragraph}>
                        Income, expenses, and net for personal, rental, or combined finances, with rental net operating income,
                        budget vs. actual, a monthly breakdown, and a year-end projection.
                    </p>
                    <Image
                        className={fullImage}
                        src='/images/property-finance/pfm-pnl@2x.webp'
                        alt='Profit and loss view with net operating income and monthly breakdown'
                        sizes={fullSizes}
                        width={1480}
                        height={812}
                    />
                </section>

                <section className='flex flex-col w-full mb-8 lg:mb-16'>
                    <h2 className={sectionTitle}>Monthly Owner Report</h2>
                    <p className={paragraph}>
                        A one-click owner statement for the rental property covering rent collection, income vs. budget, trends,
                        maintenance, and transactions, saved as a PDF.
                    </p>
                    <Image
                        className={fullImage}
                        src='/images/property-finance/pfm-owner-report@2x.webp'
                        alt='Monthly owner report for a rental property'
                        sizes={fullSizes}
                        width={1480}
                        height={812}
                    />
                </section>

                <section className={section}>
                    <Image
                        className={halfImageLeft}
                        src='/images/property-finance/pfm-budgets@2x.webp'
                        alt='Budgets with spending progress per category'
                        sizes={halfSizes}
                        width={1480}
                        height={812}
                    />
                    <article>
                        <h2 className={sectionTitle}>Budgets</h2>
                        <p className={paragraph}>
                            Monthly, quarterly, or yearly budgets per category, or an income target, with progress tracked as
                            new statements come in.
                        </p>
                    </article>
                </section>

                <section className={sectionReverse}>
                    <Image
                        className={halfImageRight}
                        src='/images/property-finance/pfm-maintenance@2x.webp'
                        alt='Maintenance schedule with recurring and one-off tasks'
                        sizes={halfSizes}
                        width={1480}
                        height={490}
                    />
                    <article>
                        <h2 className={sectionTitle}>Maintenance &amp; Documents</h2>
                        <p className={paragraph}>
                            Preventative maintenance schedules, one-off tasks, and a contractor directory, optionally mirrored to
                            Google Calendar. Receipts, leases, and insurance papers attach to the expense, property, or task they
                            belong to.
                        </p>
                        <p className={paragraph}>
                            All data is stored locally in SQLite on the user&apos;s computer.
                        </p>
                    </article>
                </section>
            </div>
        </div>
    )
}
